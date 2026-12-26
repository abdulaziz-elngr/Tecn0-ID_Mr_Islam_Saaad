import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { PARENT_COOKIE_NAME, isParentPortalEnabled, verifyParentToken } from "@/lib/parent-portal-auth";
import { normalizeWhatsAppNumber, phoneLookupVariants, toLocalPhone } from "@/lib/wa-link";

const schema = z.object({ phone: z.string().max(30) });
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: NextRequest) {
  if (!isParentPortalEnabled()) return fail("الخدمة غير متاحة حاليًا.", 404);
  const studentId = await verifyParentToken(request.cookies.get(PARENT_COOKIE_NAME)?.value);
  if (!studentId) return fail("انتهت الجلسة. ادخل من جديد.", 401);
  if (!checkRateLimit(`parent:follow:${studentId}`, 5, 60 * 60 * 1000).allowed) return fail("محاولات كتير. حاول بعد شوية.", 429);

  const parsed = schema.safeParse(await request.json().catch(() => null));
  const number = parsed.success ? normalizeWhatsAppNumber(parsed.data.phone) : null;
  if (!parsed.success || !number) return fail("اكتب رقم صحيح، مثال: 01012345678", 400);

  try {
    await db.$transaction(async (tx) => {
      const student = await tx.student.findUniqueOrThrow({ where: { id: studentId }, select: { fullName: true } });
      const existing = await tx.parent.findFirst({ where: { phone: { in: phoneLookupVariants(number) } } });
      const parent = existing
        ? await tx.parent.update({
            where: { id: existing.id },
            data: { whatsappNumber: existing.whatsappNumber ? undefined : number }
          })
        : await tx.parent.create({
            data: { fullName: `ولي أمر ${student.fullName}`, phone: toLocalPhone(number), whatsappNumber: number }
          });
      // The new number becomes primary. Older numbers stay linked, nothing is deleted.
      await tx.studentParent.updateMany({ where: { studentId }, data: { isPrimary: false } });
      await tx.studentParent.upsert({
        where: { studentId_parentId: { studentId, parentId: parent.id } },
        update: { isPrimary: true },
        create: { studentId, parentId: parent.id, relationship: "Guardian", isPrimary: true }
      });
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[parent-portal/follow-up]", err);
    return fail("حصلت مشكلة. حاول مرة تانية.", 500);
  }
}
