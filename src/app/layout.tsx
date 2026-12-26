import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "مستر إسلام سعد | متابعة ولي الأمر",
  description: "تابع حضور ابنك ومستواه ومدفوعاته مع مستر إسلام سعد.",
  icons: { icon: "/logo.png" }
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" />
      </head>
      <body style={{ fontFamily: "Cairo, system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
