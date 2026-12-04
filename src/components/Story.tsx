import { gsap } from "@/lib/motion";
import { useMotion } from "@/lib/useMotion";
import { images } from "@/lib/content";

const VALUES = ["Roasted with intention.", "Poured by hand.", "Made to linger."];

export default function Story() {
  const ref = useMotion<HTMLElement>((root, { desktop }) => {
    gsap.from(root.querySelectorAll("[data-line]"), {
      yPercent: 110,
      duration: 1.2,
      stagger: 0.1,
      ease: "power4.out",
      scrollTrigger: { trigger: root.querySelector("[data-title]"), start: "top 80%" },
    });
    gsap.from(root.querySelectorAll("[data-s-in]"), {
      opacity: 0,
      y: 30,
      duration: 1,
      stagger: 0.14,
      ease: "power2.out",
      scrollTrigger: { trigger: root.querySelector("[data-copy]"), start: "top 75%" },
    });
    gsap.fromTo(
      root.querySelector("[data-arch]"),
      { clipPath: "inset(40% 20% 40% 20% round 999px 999px 0 0)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 999px 999px 0 0)",
        ease: "none",
        scrollTrigger: { trigger: root.querySelector("[data-arch]"), start: "top 90%", end: "top 30%", scrub: true },
      },
    );
    gsap.fromTo(
      root.querySelector("[data-arch-img]"),
      { yPercent: desktop ? -12 : -6, scale: 1.25 },
      {
        yPercent: desktop ? 12 : 6,
        scale: 1.25,
        ease: "none",
        scrollTrigger: { trigger: root.querySelector("[data-arch]"), start: "top bottom", end: "bottom top", scrub: true },
      },
    );
    gsap.utils.toArray<HTMLElement>("[data-value]", root).forEach((el) => {
      gsap.from(el, {
        opacity: 0.15,
        x: -20,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 90%", end: "top 60%", scrub: true },
      });
    });
  });

  return (
    <section
      ref={ref}
      id="story"
      aria-labelledby="story-title"
      className="light-surface relative overflow-hidden bg-latte px-5 py-[14vh] text-ink md:px-10 md:py-[20vh]"
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6 md:pr-10">
          <p data-s-in className="eyebrow">
            Our Story
          </p>
          <h2
            id="story-title"
            data-title
            className="display-xl mt-6 text-[clamp(3rem,7.4vw,7.2rem)]"
          >
            {["A good cup", "deserves time."].map((l, i) => (
              <span key={l} className="word-mask block">
                <span data-line className={i === 1 ? "italic text-[#7d4f23]" : ""}>
                  {l}
                </span>
              </span>
            ))}
          </h2>

          <div data-copy className="mt-10 max-w-md">
            <p data-s-in className="text-lg leading-relaxed text-ink/75">
              Ember began with a simple belief: coffee is better when nothing is rushed. So we pour by hand, serve with
              care, and keep every table for staying a while.
            </p>
            <ul className="mt-10 border-t border-ink/15">
              {VALUES.map((v, i) => (
                <li
                  key={v}
                  data-value
                  className="font-display flex items-baseline gap-5 border-b border-ink/15 py-4 text-[1.9rem] leading-tight"
                >
                  <span className="font-sans text-[0.7rem] tracking-[0.25em] text-[#7d4f23]">0{i + 1}</span>
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <figure className="md:col-span-6 md:pl-10">
          <div
            data-arch
            className="relative mx-auto aspect-[3/4] w-full max-w-[34rem] overflow-hidden rounded-t-[999px] bg-roast"
            style={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 0 0)" }}
          >
            <img
              data-arch-img
              src={images.baristaPour}
              alt="A barista's hands pouring milk into a ceramic cup, shaping a rosetta"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="font-display mx-auto mt-5 max-w-[34rem] text-center text-xl italic text-ink/60">
            Hand-poured, every time.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
