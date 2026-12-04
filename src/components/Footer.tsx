import { BRAND, CHAT_LINK, MAILTO, NAV_LINKS } from "@/lib/content";
import { scrollToId } from "@/lib/motion";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-ink px-5 pb-28 pt-16 md:px-10 md:pb-10 md:pt-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-4xl text-cream">{BRAND.full}</p>
            <p className="mt-3 max-w-xs text-cream/60">Specialty coffee, poured slowly, in a room made for lingering.</p>
            <div className="mt-6 flex gap-3">
              <a href={CHAT_LINK} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-caramel hover:text-caramel">
                <WhatsAppIcon />
              </a>
              <a href={BRAND.phoneTel} aria-label={`Call ${BRAND.phoneDisplay}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-caramel hover:text-caramel">
                <PhoneIcon />
              </a>
              <a href={MAILTO} aria-label={`Email ${BRAND.email}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-caramel hover:text-caramel">
                <MailIcon />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="eyebrow !text-cream/45">Quick links</p>
            <ul className="mt-4 space-y-1">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(l.id);
                    }}
                    className="inline-block py-1.5 text-cream/75 transition-colors hover:text-caramel"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow !text-cream/45">Contact</p>
            <ul className="mt-4 space-y-1">
              <li>
                <a href={BRAND.phoneTel} className="inline-block py-1.5 text-cream/75 transition-colors hover:text-caramel">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={MAILTO} className="inline-block break-all py-1.5 text-cream/75 transition-colors hover:text-caramel">
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-cream/10 pt-6 text-xs text-cream/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {BRAND.full}. All rights reserved.</p>
          <p>
            Website by{" "}
            <a href="https://averonservices.netlify.app" target="_blank" rel="noopener noreferrer" className="text-cream/65 underline-offset-4 transition-colors hover:text-caramel hover:underline">
              Averon Services
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
