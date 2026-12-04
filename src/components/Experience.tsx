import { gsap } from "@/lib/motion";
import { useMotion } from "@/lib/useMotion";
import { images } from "@/lib/content";

const WORDS = ["Crafted", "slowly.", "Served", "beautifully."];

const CARDS = [
  {
    key: "a",
    img: images.baristaPour,
    alt: "A barista's hands pouring steamed milk into a ceramic cup to make latte art",
    label: "Slow bar",
    line: "Every cup poured by hand.",
    cls: "md:col-span-4 md:col-start-1 md:mt-0",
    ratio: "aspect-[3/4]",
    speed: 70,
  },
  {
    key: "b",
    img: images.coffeeBeans,
    alt: "Glossy roasted coffee beans spilling from a wooden scoop",
    label: "Roasted with intention",
    line: "Sweet, balanced, never rushed.",
    cls: "md:col-span-5 md:col-start-5 md:mt-[22vh]",
    ratio: "aspect-[4/3]",
    speed: 20,
  },
  {
    key: "c",
    img: images.cafeWindow,
    alt: "A quiet window seat with a leather bench and a small marble table holding a coffee",
    label: "Made to linger",
    line: "A corner that's yours for the afternoon.",
    cls: "md:col-span-3 md:col-start-10 md:mt-[8vh]",
    ratio: "aspect-[3/4]",
    speed: 110,
  },
];

export default function Experience() {
  const ref = useMotion<HTMLElement>((root, { desktop }) => {
    const words = gsap.utils.toArray<HTMLElement>("[data-w]", root);
    gsap.fromTo(
      words,
      { opacity: 0.12, yPercent: 40 },
      {
        opacity: 1,
        yPercent: 0,
        ease: "none",
        stagger: 0.25,
        scrollTrigger: { trigger: "[data-statement]", start: "top 85%", end: "bottom 45%", scrub: true },
      },
    );

    gsap.utils.toArray<HTMLElement>("[data-card]", root).forEach((card) => {
      const speed = parseFloat(card.dataset.speed!) * (desktop ? 1 : 0.25);
      const img = card.querySelector<HTMLElement>("[data-card-img]")!;
      const frame = card.querySelector<HTMLElement>("[data-card-frame]")!;
      gsap.fromTo(
        card,
        { y: speed },
        { y: -speed, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } },
      );
      gsap.fromTo(
        frame,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none none" },
        },
      );
      gsap.fromTo(
        img,
        { scale: 1.35 },
        { scale: 1, duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 85%" } },
      );
      gsap.from(card.querySelectorAll("[data-card-text]"), {
        opacity: 0,
        y: 20,
        duration: 0.9,
        delay: 0.35,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: card, start: "top 80%" },
      });
    });
  });

  return (
    <section
      ref={ref}
      id="experience"
      aria-labelledby="experience-title"
      className="relative bg-ink px-5 pb-[14vh] pt-[18vh] md:px-10 md:pb-[22vh] md:pt-[24vh]"
    >
      <div className="mx-auto max-w-[1400px]">
        <p className="eyebrow">The Experience</p>
        <h2
          id="experience-title"
          data-statement
          className="display-xl mt-6 max-w-[14ch] text-[clamp(3rem,9vw,9rem)] text-cream md:mt-10"
        >
          {WORDS.map((w, i) => (
            <span key={w}>
              <span className="inline-block" data-w>
                <span className={i % 2 === 1 ? "italic text-caramel" : ""}>{w}</span>
              </span>{" "}
            </span>
          ))}
        </h2>

        <div className="mt-20 grid grid-cols-1 gap-16 md:mt-28 md:grid-cols-12 md:gap-8">
          {CARDS.map((c, i) => (
            <figure
              key={c.key}
              data-card
              data-speed={c.speed}
              className={`${c.cls} ${i === 1 ? "ml-auto w-[88%] md:ml-0 md:w-auto" : i === 2 ? "w-[72%] md:w-auto" : ""}`}
            >
              <div data-card-frame className={`relative overflow-hidden rounded-[1.25rem] ${c.ratio}`}>
                <img
                  data-card-img
                  src={c.img}
                  alt={c.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-5">
                <p data-card-text className="eyebrow">
                  {c.label}
                </p>
                <p data-card-text className="font-display mt-2 text-2xl italic text-cream/80">
                  {c.line}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
