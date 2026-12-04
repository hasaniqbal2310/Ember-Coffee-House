import { useRef, useState } from "react";
import { gsap } from "@/lib/motion";
import { useMotion } from "@/lib/useMotion";
import { MENU, BOOK_LINK } from "@/lib/content";

export default function Menu() {
  const [active, setActive] = useState(MENU[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = MENU.find((m) => m.id === active)!;

  const ref = useMotion<HTMLElement>((root) => {
    gsap.from(root.querySelectorAll("[data-m-in]"), {
      opacity: 0,
      y: 50,
      duration: 1,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: root, start: "top 65%" },
    });
    gsap.fromTo(
      root.querySelector("[data-m-image]"),
      { clipPath: "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 55%" } },
    );
    gsap.to(root.querySelector("[data-m-bg]"), {
      yPercent: -30,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
    });
  });

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % MENU.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + MENU.length) % MENU.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = MENU.length - 1;
    else return;
    e.preventDefault();
    setActive(MENU[n].id);
    tabRefs.current[n]?.focus();
  };

  return (
    <section
      ref={ref}
      id="menu"
      aria-labelledby="menu-title"
      className="light-surface relative overflow-hidden rounded-t-[2rem] bg-cream px-5 py-[14vh] text-ink md:rounded-t-[3.5rem] md:px-10 md:py-[20vh]"
    >
      <span
        data-m-bg
        aria-hidden="true"
        className="font-display pointer-events-none absolute -right-[4vw] top-[8vh] select-none text-[32vw] font-light leading-none text-ink/[0.04] md:text-[24vw]"
      >
        Menu
      </span>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="max-w-3xl">
          <p data-m-in className="eyebrow">
            Signature Menu
          </p>
          <h2 id="menu-title" data-m-in className="display-xl mt-5 text-[clamp(2.8rem,7vw,6.5rem)]">
            Made by hand. <span className="italic text-[#7d4f23]">Ordered with ease.</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-10 md:mt-20 md:grid-cols-12 md:gap-12">
          {/* categories */}
          <div data-m-in className="min-w-0 md:col-span-4">
            <div
              role="tablist"
              aria-label="Menu categories"
              aria-orientation="vertical"
              className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:px-0"
            >
              {MENU.map((m, i) => {
                const on = m.id === active;
                return (
                  <button
                    key={m.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`tab-${m.id}`}
                    aria-selected={on}
                    aria-controls="menu-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(m.id)}
                    onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(m.id)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={`group relative shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-5 py-3 text-left text-[0.78rem] font-medium uppercase tracking-[0.16em] transition-all duration-500 md:flex md:items-baseline md:gap-5 md:rounded-none md:border-0 md:border-b md:border-ink/15 md:px-0 md:py-4 md:text-[inherit] md:font-normal md:normal-case md:tracking-normal ${
                      on
                        ? "border-ink bg-ink text-cream md:bg-transparent md:text-ink"
                        : "border-ink/25 text-ink/60 hover:text-ink md:border-ink/15"
                    }`}
                  >
                    <span className="hidden text-[0.7rem] tracking-[0.25em] text-[#7d4f23] md:inline">
                      0{i + 1}
                    </span>
                    <span
                      className={`font-display md:text-[clamp(2rem,3.4vw,3.2rem)] md:font-light md:leading-none md:transition-all md:duration-500 ${
                        on ? "md:translate-x-3 md:italic" : "md:translate-x-0"
                      }`}
                    >
                      {m.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-[-1px] left-0 hidden h-px bg-ink transition-all duration-700 md:block ${
                        on ? "w-full" : "w-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-10 hidden flex-col items-start gap-5 md:flex">
              <p className="max-w-[26ch] text-sm leading-relaxed text-ink/65">
                A short menu, done properly. Prices in Pakistani rupees.
              </p>
              <a href={BOOK_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                Book a Table
              </a>
            </div>
          </div>

          {/* image + items */}
          <div className="min-w-0 md:col-span-8">
            <div
              data-m-image
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] bg-roast md:aspect-[16/9]"
            >
              {MENU.map((m) => (
                <img
                  key={m.id}
                  src={m.image}
                  alt={m.alt}
                  loading="lazy"
                  decoding="async"
                  aria-hidden={m.id !== active}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1100ms] ease-out ${
                    m.id === active ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"
                  }`}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              <p className="font-display absolute bottom-5 left-6 text-3xl italic text-cream md:text-4xl" aria-hidden="true">
                {current.label}
              </p>
            </div>

            <div
              key={active}
              id="menu-panel"
              role="tabpanel"
              aria-labelledby={`tab-${active}`}
              className="mt-8 grid gap-x-12 gap-y-6 sm:grid-cols-2"
            >
              {current.items.map((it, i) => (
                <div key={it.name} className="fade-up" style={{ animationDelay: `${i * 70}ms` }}>
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display text-[1.65rem] font-medium leading-tight">{it.name}</h3>
                    <span aria-hidden="true" className="mb-1.5 flex-1 border-b border-dotted border-ink/30" />
                    <span className="text-sm font-semibold tabular-nums text-[#7d4f23]">
                      <span className="sr-only">Rs. </span>
                      <span aria-hidden="true" className="mr-1 text-[0.65rem] font-medium tracking-wider text-ink/50">
                        Rs.
                      </span>
                      {it.price}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink/65">{it.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 md:hidden">
              <a href={BOOK_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-dark w-full">
                Book a Table
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
