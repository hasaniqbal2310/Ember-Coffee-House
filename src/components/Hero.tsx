import { useLayoutEffect, useRef } from "react";
import { gsap, scrollToId, NO_PREFERENCE_QUERY, DESKTOP_QUERY, REDUCED_MOTION_QUERY } from "@/lib/motion";
import { images } from "@/lib/content";
import CoffeeCup from "./CoffeeCup";
import { BOOK_LINK } from "@/lib/content";

type BeanSpec = { left: number; top: number; size: number; rot: number; depth: number; blur?: boolean; desktopOnly?: boolean };

const BEANS: BeanSpec[] = [
  { left: 8, top: 18, size: 54, rot: -24, depth: 0.7 },
  { left: 20, top: 70, size: 34, rot: 40, depth: 0.3 },
  { left: 33, top: 12, size: 26, rot: 12, depth: 0.2 },
  { left: 12, top: 44, size: 82, rot: 62, depth: 1.2, blur: true },
  { left: 88, top: 22, size: 62, rot: 18, depth: 0.8 },
  { left: 78, top: 74, size: 40, rot: -50, depth: 0.4 },
  { left: 66, top: 10, size: 28, rot: 70, depth: 0.25 },
  { left: 92, top: 56, size: 90, rot: -20, depth: 1.3, blur: true },
  { left: 28, top: 86, size: 58, rot: 30, depth: 0.9, desktopOnly: true },
  { left: 56, top: 88, size: 30, rot: -64, depth: 0.3, desktopOnly: true },
  { left: 44, top: 6, size: 46, rot: 8, depth: 0.6, desktopOnly: true },
  { left: 72, top: 44, size: 24, rot: 100, depth: 0.2, desktopOnly: true },
  { left: 4, top: 82, size: 66, rot: -10, depth: 1.0, desktopOnly: true },
  { left: 60, top: 30, size: 22, rot: 140, depth: 0.15, desktopOnly: true },
];

const CHAPTERS: [number, string][] = [
  [1.2, "Arrival"],
  [2.4, "The bean"],
  [4.0, "The cup"],
  [6.6, "The pour"],
  [8.4, "The steam"],
  [99, "The café"],
];

const TOTAL = 12.4;
// coffee-surface centre inside the cup box (200,126 in a 400x500 viewBox starting at y=-140)
const ORIGIN_Y = ((126 + 140) / 500) * 100;

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current!;
    const stage = stageRef.current!;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add(
        { motion: NO_PREFERENCE_QUERY, desktop: DESKTOP_QUERY, reduce: REDUCED_MOTION_QUERY },
        (c) => {
          const { motion, desktop } = c.conditions as { motion: boolean; desktop: boolean };
          const one = <T extends Element>(sel: string) => q(sel)[0] as unknown as T;

          const cupWrap = one<HTMLElement>("[data-cupwrap]");
          const intro = one<HTMLElement>("[data-intro]");
          gsap.set(cupWrap, { xPercent: -50, yPercent: -50, transformOrigin: `50% ${ORIGIN_Y}%` });

          if (!motion) {
            // Reduced motion: a calm, static composition (no pin, no scrub)
            gsap.set(intro, { y: () => -window.innerHeight * 0.26 });
            gsap.set(cupWrap, { y: () => window.innerHeight * 0.17, scale: 0.72 });
            gsap.set(q("[data-scrollhint]"), { autoAlpha: 0 });
            gsap.set(q("[data-hud]"), { autoAlpha: 0 });
            return;
          }

          const beans = (q("[data-bean]") as HTMLElement[]).filter((b) => b.offsetParent !== null);
          const words = q("[data-word]");
          const caps = [1, 2, 3].map((n) => one<HTMLElement>(`[data-cap="${n}"]`));
          const stream = one<HTMLElement>("[data-stream]");
          const coffee = one<SVGGElement>('[data-cup="coffee"]');
          const art = one<SVGGElement>('[data-cup="art"]');
          const ripples = q('[data-cup="ripple"]');
          const steam = q('[data-cup="steam"]');
          const coffeeFill = one<HTMLElement>("[data-coffeefill]");
          const reveal = one<HTMLElement>("[data-reveal]");
          const revealImg = one<HTMLElement>("[data-reveal-img]");
          const revealText = q("[data-reveal-text]");
          const glow = one<HTMLElement>("[data-glow]");
          const bar = one<HTMLElement>("[data-bar]");
          const chapter = one<HTMLElement>("[data-chapter]");
          const hint = one<HTMLElement>("[data-scrollhint]");

          /* ---------- Opening: plays on load ---------- */
          gsap.from(glow, { opacity: 0, duration: 2.4, ease: "power2.out" });
          gsap.from(words, { yPercent: 118, duration: 1.3, ease: "power4.out", stagger: 0.09, delay: 0.2 });
          gsap.from(q("[data-fade-in]"), { opacity: 0, y: 14, duration: 1, ease: "power2.out", stagger: 0.12, delay: 0.9 });
          gsap.from(q("[data-bean-in]"), { scale: 0, opacity: 0, duration: 1.6, ease: "expo.out", stagger: 0.06, delay: 0.1 });

          /* ---------- Scroll story ---------- */
          const vh = desktop ? 0.5 : 0.42; // viewport heights of scroll per timeline unit
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () => "+=" + Math.round(window.innerHeight * vh * TOTAL),
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const t = self.progress * TOTAL;
                gsap.set(bar, { scaleX: self.progress });
                const label = CHAPTERS.find(([limit]) => t < limit)![1];
                if (chapter.textContent !== label) chapter.textContent = label;
              },
            },
          });

          // 0 → 1.4  scroll hint leaves, beans drift at different depths
          tl.to(hint, { opacity: 0, duration: 0.4 }, 0);
          tl.to(
            beans,
            {
              y: (_i, el: HTMLElement) => -parseFloat(el.dataset.depth!) * 140,
              rotation: (_i, el: HTMLElement) => parseFloat(el.dataset.rot!) + parseFloat(el.dataset.depth!) * 60,
              duration: 1.3,
            },
            0,
          );
          tl.to(intro, { yPercent: -28, opacity: 0, duration: 1, ease: "power2.in" }, 0.9);

          // 1.3 → 3.3  beans gather toward the centre and disappear
          tl.to(
            beans,
            {
              x: (_i, el: HTMLElement) => ((50 - parseFloat(el.dataset.left!)) / 100) * stage.clientWidth,
              y: (_i, el: HTMLElement) => ((52 - parseFloat(el.dataset.top!)) / 100) * stage.clientHeight,
              scale: 0.15,
              opacity: 0,
              duration: 2,
              ease: "power2.in",
              stagger: { each: 0.03, from: "random" },
            },
            1.3,
          );

          // chapter captions
          const capIn = (el: HTMLElement, at: number, out: number) => {
            tl.fromTo(el, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, at);
            tl.to(el, { opacity: 0, y: -36, duration: 0.5, ease: "power2.in" }, out);
          };
          capIn(caps[0], 1.7, 3.2);
          capIn(caps[1], 4.3, 6.6);
          capIn(caps[2], 7.5, 8.6);

          // 2.3 → 3.9  the cup rises into the scene
          tl.fromTo(
            cupWrap,
            { y: () => window.innerHeight * 0.78, scale: 0.8, rotation: -10, opacity: 0 },
            { y: 0, scale: 1, rotation: 0, opacity: 1, duration: 1.6, ease: "power3.out" },
            2.3,
          );
          tl.fromTo(glow, { scale: 1 }, { scale: 1.25, duration: 4 }, 2.3);

          // 4.0 → 6.9  the pour
          tl.fromTo(
            stream,
            { clipPath: "inset(0% 0% 100% 0%)", opacity: 1 },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power1.in" },
            4.0,
          );
          tl.fromTo(
            coffee,
            { scale: 0.04, y: 12 },
            { scale: 1, y: 0, duration: 2.3, ease: "power1.out" },
            4.4,
          );
          tl.fromTo(
            ripples,
            { scale: 0.2, opacity: 0.9 },
            { scale: 1.5, opacity: 0, duration: 0.55, repeat: 3, stagger: 0.27, ease: "power1.out" },
            4.5,
          );
          tl.to(stream, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.5, ease: "power1.out" }, 6.5);

          // 6.6 → 8.4  latte art settles, steam rises
          tl.fromTo(art, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 6.6);
          tl.fromTo(steam, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.18, ease: "power1.out" }, 6.8);

          // 8.4 → 9.8  camera dives into the cup
          tl.to(steam, { opacity: 0, duration: 0.5 }, 8.4);
          tl.to(cupWrap, { scale: desktop ? 26 : 30, duration: 1.5, ease: "power3.in" }, 8.5);
          tl.to(glow, { opacity: 0, duration: 0.8 }, 8.8);
          tl.fromTo(coffeeFill, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 9.15);

          // 9.7 → café emerges through the coffee
          tl.fromTo(
            reveal,
            { clipPath: "circle(0% at 50% 52%)" },
            { clipPath: "circle(100% at 50% 52%)", duration: 1.7, ease: "power2.inOut" },
            9.7,
          );
          tl.fromTo(revealImg, { scale: 1.55 }, { scale: 1, duration: 2.4, ease: "power2.out" }, 9.7);
          tl.fromTo(revealText, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power2.out" }, 11.1);
          tl.to({}, { duration: 0.01 }, TOTAL);
        },
      );
    }, root);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={rootRef} id="home" aria-label="Ember Coffee House — introduction" className="relative">
      <div ref={stageRef} className="relative h-[100svh] w-full overflow-hidden bg-ink">
        {/* shared bean gradient */}
        <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="beanGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6b4326" />
              <stop offset="0.5" stopColor="#3a2112" />
              <stop offset="1" stopColor="#1b0e07" />
            </linearGradient>
          </defs>
        </svg>

        {/* ambient glow */}
        <div
          data-glow
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(closest-side, rgba(201,145,91,0.28), rgba(217,119,43,0.08) 45%, transparent 70%)",
          }}
        />

        {/* floating beans */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          {BEANS.map((b, i) => (
            <span
              key={i}
              data-bean
              data-left={b.left}
              data-top={b.top}
              data-depth={b.depth}
              data-rot={b.rot}
              className={`absolute ${b.desktopOnly ? "hidden md:block" : ""}`}
              style={{
                left: `${b.left}%`,
                top: `${b.top}%`,
                width: b.size,
                height: b.size * 1.33,
                marginLeft: -b.size / 2,
                marginTop: -(b.size * 1.33) / 2,
                transform: `rotate(${b.rot}deg)`,
                filter: b.blur ? "blur(3px)" : undefined,
              }}
            >
              <span data-bean-in className="block h-full w-full">
                <svg
                  viewBox="0 0 60 80"
                  className="bean-float block h-full w-full"
                  style={{ animationDelay: `${-i * 0.9}s`, animationDuration: `${6 + (i % 4)}s` }}
                >
                  <ellipse cx="30" cy="40" rx="25" ry="35" fill="url(#beanGrad)" />
                  <path d="M30 6 C 16 26, 44 42, 30 74" fill="none" stroke="#0e0704" strokeWidth="3.4" strokeLinecap="round" />
                  <ellipse cx="22" cy="24" rx="5" ry="9" fill="#fff" opacity="0.1" transform="rotate(-20 22 24)" />
                </svg>
              </span>
            </span>
          ))}
        </div>

        {/* opening headline */}
        <div
          data-intro
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
        >
          <p data-fade-in className="eyebrow mb-6 md:mb-8">
            Ember Coffee House · Lahore
          </p>
          <h1 className="display-xl max-w-[16ch] text-[clamp(3.3rem,9.2vw,8.2rem)] text-cream">
            {["Where", "coffee", "becomes", "an"].map((w) => (
              <span key={w}>
                <span className="word-mask">
                  <span data-word>{w}</span>
                </span>{" "}
              </span>
            ))}
            <span className="word-mask">
              <span data-word className="italic text-caramel">
                experience.
              </span>
            </span>
          </h1>
          <div data-fade-in className="mt-9 flex flex-col items-center gap-3 sm:flex-row md:mt-12">
            <a href={BOOK_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book a Table
            </a>
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("menu");
              }}
              className="btn btn-ghost"
            >
              View Menu
            </a>
          </div>
        </div>

        {/* scroll hint */}
        <div
          data-scrollhint
          data-fade-in
          aria-hidden="true"
          className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-cream/60"
        >
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-cream/15">
            <span className="scroll-cue-line absolute inset-0 block bg-caramel" />
          </span>
        </div>

        {/* the cup */}
        <div
          data-cupwrap
          className="absolute left-1/2 top-1/2 z-30 w-[min(86vw,50svh,540px)]"
        >
          <CoffeeCup />
          {/* coffee stream */}
          <div
            data-stream
            aria-hidden="true"
            className="absolute left-1/2 w-[clamp(5px,1.9%,10px)] -translate-x-1/2 rounded-full"
            style={{
              bottom: `${100 - ORIGIN_Y}%`,
              height: "130svh",
              clipPath: "inset(0% 0% 100% 0%)",
              background: "linear-gradient(90deg,#24130a,#9a6034 45%,#2b170b)",
            }}
          />
        </div>

        {/* chapter captions */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[12svh] z-40 px-6 text-center md:inset-x-auto md:bottom-auto md:left-[6vw] md:top-1/2 md:max-w-[24vw] md:-translate-y-1/2 md:px-0 md:text-left">
          {[
            { n: "01", k: "Roast", t: "Roasted with intention." },
            { n: "02", k: "Pour", t: "Poured with patience." },
            { n: "03", k: "Ritual", t: "Your daily ritual, elevated." },
          ].map((c, i) => (
            <div key={c.n} data-cap={i + 1} className="absolute inset-x-0 bottom-0 opacity-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2">
              <p className="eyebrow mb-3">
                {c.n} — {c.k}
              </p>
              <p className="display-xl text-[clamp(2rem,4.2vw,3.8rem)] italic text-cream">{c.t}</p>
            </div>
          ))}
        </div>

        {/* coffee flood + café reveal */}
        <div
          data-coffeefill
          aria-hidden="true"
          className="absolute inset-0 z-50 opacity-0"
          style={{ background: "radial-gradient(circle at 50% 52%, #8a5430 0%, #4a2a14 45%, #1d0f07 100%)" }}
        />
        <div
          data-reveal
          className="absolute inset-0 z-[60] overflow-hidden bg-ink"
          style={{ clipPath: "circle(0% at 50% 52%)" }}
        >
          <img
            data-reveal-img
            src={images.cafeInterior}
            alt="Inside Ember Coffee House: a walnut bar, brass pendant lamps and warm window light"
            className="h-full w-full object-cover"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/20 to-ink" />
          <div className="absolute inset-x-0 bottom-[16svh] flex flex-col items-center px-6 text-center">
            <p data-reveal-text className="eyebrow mb-4 opacity-0">
              Ember Coffee House
            </p>
            <p data-reveal-text className="display-xl text-[clamp(3.8rem,10vw,9rem)] text-cream opacity-0">
              Step <span className="italic text-caramel">inside.</span>
            </p>
          </div>
        </div>

        {/* HUD: chapter + progress */}
        <div
          data-hud
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 bottom-4 z-[70] flex items-center gap-4 md:inset-x-[6vw] md:bottom-7"
        >
          <span data-chapter className="w-24 text-[0.65rem] uppercase tracking-[0.28em] text-cream/70">
            Arrival
          </span>
          <span className="relative block h-px flex-1 bg-cream/15">
            <span data-bar className="absolute inset-0 origin-left scale-x-0 bg-caramel" />
          </span>
        </div>
      </div>
    </section>
  );
}
