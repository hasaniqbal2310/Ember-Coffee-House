import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, BOOK_LINK } from "@/lib/content";
import { lockScroll, scrollToId } from "@/lib/motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the section currently in view
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const update = () => {
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    // let the scroll lock release before scrolling
    window.setTimeout(() => scrollToId(id), wasOpen ? 60 : 0);
  };

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-caramel px-5 py-3 text-sm font-semibold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[90] transition-all duration-500 ${
          scrolled && !open ? "py-2 md:py-3" : "py-4 md:py-6"
        }`}
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 transition-all duration-500 md:px-8 ${
            scrolled && !open
              ? "rounded-full border border-cream/10 bg-ink/70 py-2.5 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl md:w-[min(1100px,calc(100%-3rem))]"
              : "py-1"
          }`}
        >
          <a
            href="#home"
            onClick={go("home")}
            className="relative z-[95] flex items-center gap-2.5"
            aria-label="Ember Coffee House — back to top"
          >
            <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
              <rect width="64" height="64" rx="16" fill="#c9915b" />
              <ellipse cx="32" cy="32" rx="12" ry="19" transform="rotate(28 32 32)" fill="#120d0a" />
              <path d="M24 17 C 37 26, 27 38, 40 47" stroke="#c9915b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            </svg>
            <span className="font-display text-2xl font-medium tracking-[0.04em] text-cream">Ember</span>
          </a>

          <ul className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`relative py-2 text-[0.78rem] font-medium uppercase tracking-[0.18em] transition-colors hover:text-cream ${
                    active === l.id ? "text-cream" : "text-cream/65"
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-caramel transition-transform duration-500 ${
                      active === l.id ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={BOOK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hidden !min-h-11 !px-6 !text-[0.72rem] md:inline-flex"
            >
              Book a Table
            </a>
            <button
              ref={menuBtn}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="relative z-[95] flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-ink/40 backdrop-blur md:hidden"
            >
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 block h-px w-5 bg-cream transition-all duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-px w-5 bg-cream transition-opacity duration-300 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-5 bg-cream transition-all duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-[85] flex flex-col justify-between bg-ink px-6 pb-10 pt-28 transition-[clip-path,opacity] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] md:hidden ${
          open ? "opacity-100 [clip-path:circle(150%_at_90%_5%)]" : "pointer-events-none opacity-0 [clip-path:circle(0%_at_90%_5%)]"
        }`}
      >
        <ul className="flex flex-col gap-2">
          {NAV_LINKS.map((l, i) => (
            <li key={l.id} className="overflow-hidden">
              <a
                href={`#${l.id}`}
                onClick={go(l.id)}
                className="font-display block py-2 text-[3.2rem] font-light leading-none text-cream transition-all duration-700"
                style={{
                  transform: open ? "translateY(0)" : "translateY(110%)",
                  transitionDelay: open ? `${200 + i * 80}ms` : "0ms",
                }}
              >
                <span className="mr-4 align-middle text-xs tracking-[0.3em] text-caramel">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3">
          <a href={BOOK_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
            Book a Table
          </a>
          <a href="tel:03712345930" className="btn btn-ghost w-full">
            Call 03712345930
          </a>
        </div>
      </div>
    </>
  );
}
