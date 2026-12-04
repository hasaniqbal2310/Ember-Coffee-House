import { gsap } from "@/lib/motion";
import { useMotion } from "@/lib/useMotion";
import { images } from "@/lib/content";

type Tile = { src: string; alt: string; ratio: string };

const COLUMNS: { speed: number; cls: string; tiles: Tile[] }[] = [
  {
    speed: -60,
    cls: "",
    tiles: [
      { src: images.baristaPour, alt: "Milk being poured into a cup to shape latte art", ratio: "aspect-[3/4]" },
      { src: images.dessert, alt: "Burnt basque cheesecake served with an espresso", ratio: "aspect-square" },
    ],
  },
  {
    speed: 70,
    cls: "mt-16 md:mt-28",
    tiles: [
      { src: images.cafeInterior, alt: "Warm light across the walnut bar and brass lamps", ratio: "aspect-[4/3]" },
      { src: images.coldCoffee, alt: "A tall iced latte with swirling milk", ratio: "aspect-[3/4]" },
      { src: images.coffeeBeans, alt: "Roasted beans in a wooden scoop", ratio: "aspect-square" },
    ],
  },
  {
    speed: -90,
    cls: "max-md:hidden",
    tiles: [
      { src: images.cafeWindow, alt: "A quiet window seat with a cup of coffee", ratio: "aspect-[3/4]" },
      { src: images.tea, alt: "Spiced masala chai with cinnamon and cardamom", ratio: "aspect-[4/3]" },
      { src: images.espresso, alt: "An espresso with golden crema", ratio: "aspect-square" },
    ],
  },
];

export default function Gallery() {
  const ref = useMotion<HTMLElement>((root, { desktop }) => {
    gsap.utils.toArray<HTMLElement>("[data-col]", root).forEach((col) => {
      const s = parseFloat(col.dataset.speed!) * (desktop ? 1.4 : 0.5);
      gsap.fromTo(
        col,
        { y: -s },
        { y: s, ease: "none", scrollTrigger: { trigger: root.querySelector("[data-grid]"), start: "top bottom", end: "bottom top", scrub: true } },
      );
    });
    gsap.utils.toArray<HTMLElement>("[data-tile]", root).forEach((tile) => {
      gsap.fromTo(
        tile,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: tile, start: "top 90%" } },
      );
      gsap.fromTo(
        tile.querySelector("img"),
        { scale: 1.3 },
        { scale: 1, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: tile, start: "top 90%" } },
      );
    });
    gsap.from(root.querySelectorAll("[data-g-in]"), {
      opacity: 0,
      y: 40,
      duration: 1,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: root, start: "top 70%" },
    });
  });

  return (
    <section
      ref={ref}
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative overflow-hidden bg-roast px-5 py-[14vh] md:px-10 md:py-[20vh]"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p data-g-in className="eyebrow">
              Gallery
            </p>
            <h2 id="gallery-title" data-g-in className="display-xl mt-5 text-[clamp(3rem,8vw,8rem)] text-cream">
              Moments, <span className="italic text-caramel">poured.</span>
            </h2>
          </div>
          <p data-g-in className="max-w-[24ch] text-base leading-relaxed text-cream/60">
            Light, steam and small details from the bar and the room.
          </p>
        </div>

        <div data-grid className="mt-16 grid grid-cols-2 items-start gap-3 md:mt-24 md:grid-cols-3 md:gap-6">
          {COLUMNS.map((col, i) => (
            <div key={i} data-col data-speed={col.speed} className={`flex flex-col gap-3 md:gap-6 ${col.cls}`}>
              {col.tiles.map((t) => (
                <div key={t.alt} data-tile className={`group relative overflow-hidden rounded-xl md:rounded-2xl ${t.ratio}`}>
                  <img
                    src={t.src}
                    alt={t.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
