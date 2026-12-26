"use client";

import { useState, type FormEvent } from "react";

export function FollowUpForm() {
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  async function save(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch("/api/parent-portal/follow-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone })
      });
      const body = await res.json();
      setResult({ ok: res.ok, text: res.ok ? "تم حفظ رقمك. السنتر هيتابع معاك عليه." : body.error });
    } catch {
      setResult({ ok: false, text: "مفيش اتصال بالإنترنت. حاول تاني." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="card flex flex-col gap-3 border-2 border-tecno-gold p-4">
      <div>
        <h2 className="font-bold">عاوز متابعة دورية لابنك؟</h2>
        <p className="text-sm text-black/60">سجّل رقم تليفونك عشان تتابع ابنك. ده اختياري.</p>
      </div>
      <input type="tel" inputMode="tel" dir="ltr" required value={phone} onChange={(e) => setPhone(e.target.value)}
        placeholder="01012345678" aria-label="رقم تليفون ولي الأمر" className="rounded-lg border border-black/20 bg-white px-3 py-2" />
      <button disabled={busy} className="rounded-xl bg-tecno-gold px-4 py-3 font-bold text-tecno-ink disabled:opacity-60">
        {busy ? "جاري الحفظ…" : "احفظ رقمي"}
      </button>
      {result && <p role="status" className={`text-sm ${result.ok ? "text-green-700" : "text-red-700"}`}>{result.text}</p>}
    </form>
  );
}
