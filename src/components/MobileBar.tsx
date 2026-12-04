import { useEffect, useState } from "react";
import { BRAND, CHAT_LINK } from "@/lib/content";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

/** Thumb-friendly call / WhatsApp bar, phones only. Appears once the visitor starts exploring. */
export default function MobileBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-[80] grid grid-cols-2 gap-2 rounded-full border border-cream/10 bg-ink/80 p-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-all duration-500 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
      aria-hidden={!show}
      inert={!show}
    >
      <a href={BRAND.phoneTel} className="btn btn-ghost !min-h-12 !px-4 !text-[0.72rem]">
        <PhoneIcon className="h-4 w-4" /> Call
      </a>
      <a href={CHAT_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-12 !px-4 !text-[0.72rem]">
        <WhatsAppIcon className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}
