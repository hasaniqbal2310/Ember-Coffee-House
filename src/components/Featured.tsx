import { gsap } from "@/lib/motion";
import { useMotion } from "@/lib/useMotion";
import { images, BOOK_LINK } from "@/lib/content";

const NOTES = ["Toasted honey", "Caramel", "Cocoa"];

export default function Featured() {
  const ref = useMotion<HTMLElement>((root, { desktop }) => {
    const trig = { trigger: root, start: "top bottom", end: "bottom top", scrub: true };
    gsap.fromTo("[data-disc]", { rotation: -50, scale: 0.78 }, { rotation: 40, scale: 1.04, ease: "none", scrollTrigger: trig }, );
    gsap.fromTo("[data-ring]", { rotation: 0 }, { rotation: desktop ? 220 : 140, ease: "none", scrollTrigger: trig });
    gsap.from(root.querySelectorAll("[data-f-in]"), {
      opacity: 0,
      y: 40,
      duration: 1,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: root.querySelector("[data-f-copy]"), start: "top 75%" },
    });
    gsap.from("[data-disc-wrap]", {
      opacity: 0,
      scale: 0.85,
      duration: 1.4,
      ease: "power3.out",
      scrollTrigger: { trigger: root, start: "top 60%" },
    });
  });

  return (
    <section
      ref={ref}
      id="featured"
      aria-labelledby="featured-title"
      className="relative overflow-hidden bg-bark px-5 py-[14vh] md:px-10 md:py-[20vh]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-1/2 h-[80vmax] w-[80vmax] -translate-y-1/2"
        style={{ background: "radial-gradient(closest-side, rgba(217,119,43,0.18), transparent 70%)" }}
      />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 md:grid-cols-12 md:gap-8">
        <div data-disc-wrap className="relative mx-auto aspect-square w-[min(82vw,36rem)] md:col-span-6 md:ml-8 md:w-[calc(100%-4rem)] md:max-w-[36rem]">
          <svg
            data-ring
            viewBox="0 0 200 200"
            className="absolute inset-[-6%] h-[112%] w-[112%] text-caramel"
            aria-hidden="true"
          >
            <defs>
              <path id="ringPath" d="M100 100 m -86 0 a 86 86 0 1 1 172 0 a 86 86 0 1 1 -172 0" />
            </defs>
            <text fill="currentColor" fontSize="8.6" fontFamily="Inter Variable, sans-serif" fontWeight="500">
              <textPath href="#ringPath" textLength="536" lengthAdjust="spacing">
                BURNT HONEY LATTE · SIGNATURE · BURNT HONEY LATTE · SIGNATURE ·
              </textPath>
            </text>
          </svg>
          <div data-disc className="h-full w-full overflow-hidden rounded-full shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
            <img
              src={images.latte}
              alt="Overhead view of the Burnt Honey Latte with rosetta latte art and a ribbon of honey"
              loading="lazy"
              decoding="async"
              className="h-full w-full scale-110 object-cover"
            />
          </div>
        </div>

        <div data-f-copy className="md:col-span-6 md:pl-12">
          <p data-f-in className="eyebrow">
            Featured Specialty
          </p>
          <h2
            id="featured-title"
            data-f-in
            className="display-xl mt-5 text-[clamp(3.2rem,7.6vw,7.4rem)] text-cream"
          >
            Burnt Honey <span className="italic text-caramel">Latte</span>
          </h2>
          <p data-f-in className="mt-6 max-w-md text-lg leading-relaxed text-cream/70">
            A double shot of espresso, silky steamed milk and a ribbon of honey, toasted until it turns deep amber.
          </p>
          <ul data-f-in className="mt-8 flex flex-wrap gap-2.5" aria-label="Tasting notes">
            {NOTES.map((n) => (
              <li key={n} className="rounded-full border border-cream/20 px-4 py-2 text-[0.72rem] uppercase tracking-[0.18em] text-cream/80">
                {n}
              </li>
            ))}
          </ul>
          <div data-f-in className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <p className="font-display text-5xl text-cream">
              <span className="mr-2 font-sans text-xs tracking-[0.2em] text-cream/55">RS.</span>780
            </p>
            <a href={BOOK_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto">
              Book a Table
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
