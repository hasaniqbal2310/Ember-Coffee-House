import { gsap } from "@/lib/motion";
import { useMotion } from "@/lib/useMotion";
import { images } from "@/lib/content";

function BigBean() {
  return (
    <svg viewBox="0 0 60 80" className="h-full w-full" role="img" aria-label="A single roasted coffee bean">
      <defs>
        <linearGradient id="bigBean" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a5a34" />
          <stop offset="0.5" stopColor="#47281a" />
          <stop offset="1" stopColor="#1b0e07" />
        </linearGradient>
      </defs>
      <ellipse cx="30" cy="40" rx="25" ry="35" fill="url(#bigBean)" />
      <path d="M30 6 C 16 26, 44 42, 30 74" fill="none" stroke="#0e0704" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="21" cy="23" rx="4.5" ry="9" fill="#fff" opacity="0.14" transform="rotate(-20 21 23)" />
    </svg>
  );
}

const STEPS = [
  { n: "01", title: "Select", line: "Beans chosen for sweetness and balance.", visual: "photo", img: images.coffeeBeans, alt: "Glossy roasted coffee beans in a wooden scoop" },
  { n: "02", title: "Roast", line: "Roasted with intention. Never rushed.", visual: "bean" },
  { n: "03", title: "Extract", line: "Dialled in daily, shot by shot.", visual: "photo", img: images.espresso, alt: "A freshly pulled espresso with thick golden crema" },
  { n: "04", title: "Pour", line: "Finished by hand, served at its best.", visual: "photo", img: images.baristaPour, alt: "Hands pouring steamed milk into a cup" },
] as const;

export default function CoffeeStory() {
  const ref = useMotion<HTMLElement>((root, { desktop }) => {
    const pin = root.querySelector<HTMLElement>("[data-pin]")!;
    const track = root.querySelector<HTMLElement>("[data-track]")!;
    const bar = root.querySelector<HTMLElement>("[data-bar]")!;

    if (!desktop) {
      // Lighter, vertical choreography for touch screens
      gsap.utils.toArray<HTMLElement>("[data-step]", root).forEach((el) => {
        gsap.from(el.querySelectorAll("[data-step-in]"), {
          opacity: 0,
          y: 40,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%" },
        });
        const spin = el.querySelector("[data-spin]");
        if (spin) {
          gsap.to(spin, { rotation: 140, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        }
      });
      return;
    }

    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: {
        trigger: pin,
        start: "top top",
        end: () => "+=" + dist(),
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
      },
    });

    gsap.utils.toArray<HTMLElement>("[data-step]", root).forEach((step) => {
      const st = { containerAnimation: tween, trigger: step };
      const frame = step.querySelector<HTMLElement>("[data-frame]");
      const img = step.querySelector<HTMLElement>("[data-frame-img]");
      const num = step.querySelector<HTMLElement>("[data-num]");
      const spin = step.querySelector<HTMLElement>("[data-spin]");
      if (frame) {
        gsap.fromTo(
          frame,
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power3.out", scrollTrigger: { ...st, start: "left 80%", toggleActions: "play none none reverse" } },
        );
      }
      if (img) {
        gsap.fromTo(img, { xPercent: -9, scale: 1.2 }, { xPercent: 9, scale: 1.2, ease: "none", scrollTrigger: { ...st, start: "left right", end: "right left", scrub: true } });
      }
      if (num) {
        gsap.fromTo(num, { xPercent: 25 }, { xPercent: -25, ease: "none", scrollTrigger: { ...st, start: "left right", end: "right left", scrub: true } });
      }
      if (spin) {
        gsap.fromTo(spin, { rotation: -40 }, { rotation: 140, ease: "none", scrollTrigger: { ...st, start: "left right", end: "right left", scrub: true } });
      }
      gsap.from(step.querySelectorAll("[data-step-in]"), {
        opacity: 0,
        y: 30,
        duration: 0.9,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { ...st, start: "left 75%", toggleActions: "play none none reverse" },
      });
    });
  });

  return (
    <section ref={ref} id="coffee-story" aria-labelledby="story-process-title" className="relative bg-roast">
      <div data-pin className="relative overflow-hidden hs:h-screen">
        <div data-track className="flex flex-col hs:h-full hs:w-max hs:flex-row hs:items-center">
          {/* intro panel */}
          <div className="flex shrink-0 flex-col justify-center px-5 pb-10 pt-[16vh] hs:h-full hs:w-[70vw] hs:px-[8vw] hs:pb-0 hs:pt-0">
            <p className="eyebrow">The Coffee Story</p>
            <h2
              id="story-process-title"
              className="display-xl mt-6 max-w-[11ch] text-[clamp(3.2rem,8.5vw,8.5rem)] text-cream"
            >
              From bean to <span className="italic text-caramel">ritual.</span>
            </h2>
            <p className="mt-8 hidden items-center gap-4 text-[0.7rem] uppercase tracking-[0.3em] text-cream/55 hs:flex">
              Keep scrolling
              <span className="block h-px w-16 bg-caramel" />
            </p>
          </div>

          {STEPS.map((s) => (
            <article
              key={s.n}
              data-step
              className="relative flex shrink-0 flex-col justify-center gap-8 px-5 py-12 hs:h-full hs:w-[78vw] hs:flex-row hs:items-center hs:gap-[5vw] hs:px-[4vw] hs:py-0"
            >
              <span
                data-num
                aria-hidden="true"
                className="font-display stroke-text pointer-events-none absolute -top-2 right-2 select-none text-[34vw] leading-none opacity-40 hs:-top-[6vh] hs:right-auto hs:left-[2vw] hs:text-[22vw]"
              >
                {s.n}
              </span>

              <div className="relative z-10 hs:w-[26vw]">
                <p data-step-in className="eyebrow">
                  Step {s.n}
                </p>
                <h3 data-step-in className="display-xl mt-3 text-[clamp(2.6rem,5vw,5rem)] text-cream">
                  {s.title}
                </h3>
                <p data-step-in className="mt-4 max-w-[26ch] text-base leading-relaxed text-cream/70 hs:text-lg">
                  {s.line}
                </p>
              </div>

              {s.visual === "photo" ? (
                <div
                  data-frame
                  className="relative z-10 aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] hs:aspect-auto hs:h-[62vh] hs:w-[34vw]"
                >
                  <img
                    data-frame-img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover "
                  />
                </div>
              ) : (
                <div
                  className="relative z-10 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[1.25rem] hs:aspect-auto hs:h-[62vh] hs:w-[34vw]"
                  style={{ background: "radial-gradient(circle at 50% 50%, #3a2314 0%, #1a110b 70%)" }}
                >
                  <div className="absolute h-[70%] w-[70%] rounded-full border border-caramel/20" />
                  <div className="absolute h-[48%] w-[48%] rounded-full border border-caramel/30" />
                  <div data-spin className="h-[44%] w-auto aspect-[3/4] drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]">
                    <BigBean />
                  </div>
                </div>
              )}
            </article>
          ))}

          <div className="hidden h-full w-[20vw] shrink-0 hs:block" aria-hidden="true" />
        </div>

        <div aria-hidden="true" className="absolute inset-x-[8vw] bottom-8 hidden h-px bg-cream/15 hs:block">
          <span data-bar className="absolute inset-0 origin-left scale-x-0 bg-caramel" />
        </div>
      </div>
    </section>
  );
}
