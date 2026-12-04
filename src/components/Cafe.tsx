import { gsap } from "@/lib/motion";
import { useMotion } from "@/lib/useMotion";
import { images } from "@/lib/content";

const FACTS = [
  { k: "Morning light", v: "Windows that open the room." },
  { k: "Slow bar", v: "Watch every cup being made." },
  { k: "Quiet corners", v: "Seats you won't want to leave." },
];

export default function Cafe() {
  const ref = useMotion<HTMLElement>((root, { desktop }) => {
    const frame = root.querySelector<HTMLElement>("[data-frame]")!;
    const imgs = root.querySelectorAll<HTMLElement>("[data-img]");
    const title = root.querySelector<HTMLElement>("[data-ghost]")!;
    const text = root.querySelectorAll("[data-t]");

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: root.querySelector("[data-pin]"),
        start: "top top",
        end: desktop ? "+=150%" : "+=120%",
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
      },
    });
    tl.fromTo(
      frame,
      { clipPath: desktop ? "inset(16% 22% 16% 22% round 28px)" : "inset(18% 8% 20% 8% round 22px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power2.inOut" },
      0,
    );
    tl.fromTo(imgs, { scale: 1.35 }, { scale: 1, duration: 1.6, ease: "power2.out" }, 0);
    tl.fromTo(title, { scale: 0.9, opacity: 1 }, { scale: 1.25, opacity: 0, duration: 0.8 }, 0);
    tl.fromTo(text, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, ease: "power2.out" }, 0.8);
    tl.to({}, { duration: 0.5 });
  });

  return (
    <section ref={ref} id="cafe" aria-labelledby="cafe-title" className="relative bg-ink">
      <div data-pin className="relative h-[100svh] w-full overflow-hidden">
        <p
          data-ghost
          aria-hidden="true"
          className="font-display stroke-text absolute inset-0 flex select-none items-center justify-center text-[28vw] font-light leading-none md:text-[20vw]"
        >
          The Café
        </p>

        <div
          data-frame
          className="absolute inset-0 grid grid-cols-1 overflow-hidden bg-ink md:grid-cols-[1.75fr_1fr]"
        >
          <div className="relative hidden overflow-hidden md:block">
            <img
              data-img
              src={images.cafeInterior}
              alt="The Ember dining room: a walnut bar, brass pendant lamps and golden window light"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative overflow-hidden">
            <img
              data-img
              src={images.cafeWindow}
              alt="A leather window seat with a small marble table and a cup of coffee"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/30" />

          <div className="absolute inset-x-0 bottom-0 px-5 pb-[9svh] md:px-[6vw] md:pb-[10svh]">
            <p data-t className="eyebrow">
              The Café
            </p>
            <h2
              id="cafe-title"
              data-t
              className="display-xl mt-4 max-w-[14ch] text-[clamp(2.8rem,7.5vw,7.5rem)] text-cream"
            >
              A room made for <span className="italic text-caramel">lingering.</span>
            </h2>
            <ul className="mt-8 grid gap-4 md:mt-12 md:max-w-4xl md:grid-cols-3 md:gap-8">
              {FACTS.map((f) => (
                <li key={f.k} data-t className="border-t border-cream/25 pt-4">
                  <p className="font-display text-2xl text-cream">{f.k}</p>
                  <p className="mt-1 text-sm text-cream/65">{f.v}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
