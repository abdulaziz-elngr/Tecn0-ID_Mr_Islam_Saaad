const PATHS = {
  phone: "M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11 11 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11 11 0 00.6 3.6 1 1 0 01-.25 1z",
  whatsapp: "M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 2a8 8 0 11-4.2 14.8l-.4-.2-2.6.7.7-2.5-.3-.4A8 8 0 0112 4zM8.8 7.5c-.5 0-1.3.6-1.3 2 0 2.6 3.5 6.5 6.7 7 1.500.2 2.600-.8 2.600-1.700v-.6l-2.300-1.100-1 1.200c-1.600-.6-2.900-1.900-3.600-3.200l.8-1-1-2.500z",
  youtube: "M22 8.200a3 3 0 00-2.100-2.100C18 5.600 12 5.600 12 5.600s-6 0-7.900.5A3 3 0 002 8.200 31 31 0 001.500 12 31 31 0 002 15.800a3 3 0 002.100 2.100c1.900.5 7.900.5 7.900.5s6 0 7.900-.5a3 3 0 002.100-2.100 31 31 0 00.5-3.800 31 31 0 00-.5-3.800zM10 15V9l5.200 3z",
  facebook: "M24 12a12 12 0 10-13.900 11.900v-8.400H7.100V12h3V9.400c0-3 1.800-4.700 4.500-4.700 1.300 0 2.700.2 2.700.2v3h-1.500c-1.500 0-2 .9-2 1.900V12h3.400l-.5 3.500h-2.900v8.400A12 12 0 0024 12z"
};

export function Icon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true" className="h-5 w-5 shrink-0">
      <path d={PATHS[name]} />
    </svg>
  );
}

const PHONE = "201037562931";
const CHANNELS = [
  ["قناة الصف الأول", "https://whatsapp.com/channel/0029VbDjUWyLI8Yb5Xgt8C32"],
  ["قناة الصف الثاني", "https://whatsapp.com/channel/0029Vb9Niku7tkjCHlscFR0Z"],
  ["قناة الصف الثالث", "https://whatsapp.com/channel/0029VbE4PqMAzNc2PnUnn631"]
] as const;

const btn = "flex min-h-14 items-center justify-center gap-2 rounded-2xl px-3 py-3 text-center font-bold shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-95";

function Out({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`${btn} ${className}`}>{children}</a>;
}

const card = "rounded-3xl border border-black/5 bg-white p-5 shadow-[0_10px_35px_-15px_rgba(120,90,10,0.25)]";

export function Contact() {
  return (
    <div className="flex flex-col gap-5">
      <section className={card}>
        <h2 className="text-lg font-bold">كلّم السنتر</h2>
        <p className="mb-4 text-sm text-black/55"><bdi dir="ltr">+20 10 37562931</bdi></p>
        <div className="grid grid-cols-2 gap-3">
          <a href={`tel:+${PHONE}`} className={`${btn} bg-tecno-gold text-tecno-ink`}><Icon name="phone" />مكالمة تليفون</a>
          <Out href={`https://wa.me/${PHONE}`} className="bg-[#0f7a43] text-white"><Icon name="whatsapp" />رسالة واتساب</Out>
        </div>
      </section>
      <section className={card}>
        <details className="group">
          <summary className={`${btn} cursor-pointer list-none justify-between border border-[#0f7a43]/30 bg-[#f0faf4] px-4 text-[#0f7a43] [&::-webkit-details-marker]:hidden`}>
            <span className="flex items-center gap-2"><Icon name="whatsapp" />قنوات الواتساب</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
          </summary>
          <div className="rise mt-3 flex flex-col gap-2">
            {CHANNELS.map(([label, href]) => (
              <Out key={href} href={href} className="border border-black/10 bg-white text-tecno-ink"><span className="text-[#0f7a43]"><Icon name="whatsapp" /></span>{label}</Out>
            ))}
          </div>
        </details>
      </section>
      <section className={card}>
        <h2 className="mb-4 text-lg font-bold">تابع مستر إسلام سعد</h2>
        <div className="grid grid-cols-2 gap-3">
          <Out href="https://www.youtube.com/@IslamSaad-j8e" className="bg-[#c4001d] text-white"><Icon name="youtube" />يوتيوب</Out>
          <Out href="https://www.facebook.com/share/1EgiV2DHvm/" className="bg-[#0b5fcc] text-white"><Icon name="facebook" />فيسبوك</Out>
        </div>
      </section>
    </div>
  );
}

export function Credit() {
  return (
    <footer dir="ltr" className="border-t border-black/5 bg-white px-4 py-6 text-center text-sm text-black/60">
      System developed by <strong className="text-tecno-gold-dark">Tecno</strong>
    </footer>
  );
}
