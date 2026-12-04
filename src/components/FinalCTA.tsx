import { gsap } from "@/lib/motion";
import { useMotion } from "@/lib/useMotion";
import { BOOK_LINK, BRAND } from "@/lib/content";
import { PhoneIcon } from "./Icons";
import { scrollToId } from "@/lib/motion";

export default function FinalCTA() {
  const ref = useMotion<HTMLElement>((root) => {
    gsap.from(root.querySelectorAll("[data-line]"), {
      yPercent: 115,
      duration: 1.3,
      stagger: 0.12,
      ease: "power4.out",
      scrollTrigger: { trigger: root, start: "top 60%" },
    });
    gsap.from(root.querySelectorAll("[data-c-in]"), {
      opacity: 0,
      y: 30,
      duration: 1,
      stagger: 0.12,
      delay: 0.4,
      ease: "power2.out",
      scrollTrigger: { trigger: root, start: "top 55%" },
    });
    gsap.fromTo(
      root.querySelector("[data-marquee]"),
      { xPercent: 0 },
      { xPercent: -30, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });

  return (
    <section
      ref={ref}
      id="reserve"
      aria-labelledby="cta-title"
      className="light-surface relative overflow-hidden rounded-t-[2rem] bg-caramel px-5 py-[16vh] text-ink md:rounded-t-[3.5rem] md:px-10 md:py-[22vh]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[6vh] overflow-hidden">
        <div data-marquee className="font-display whitespace-nowrap text-[22vw] font-light leading-none text-ink/[0.07]">
          Crafted slowly. Served beautifully. Crafted slowly. Served beautifully.
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[1400px] flex-col items-center text-center">
        <p data-c-in className="eyebrow !text-ink/70">
          Visit Us
        </p>
        <h2 id="cta-title" className="display-xl mt-6 text-[clamp(3.4rem,11vw,11rem)]">
          <span className="word-mask block">
            <span data-line>Your table</span>
          </span>
          <span className="word-mask block">
            <span data-line className="italic">
              is waiting.
            </span>
          </span>
        </h2>
        <p data-c-in className="mt-8 max-w-md text-lg text-ink/75">
          Reserve a seat, or simply walk in. The coffee will be ready.
        </p>
        <div data-c-in className="mt-10 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row">
          <a href={BOOK_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-dark !min-h-14 sm:!px-10">
            Book a Table
          </a>
          <a href="#visit" onClick={(e) => {
              e.preventDefault();
              scrollToId("visit");
            }} className="btn btn-ghost-dark !min-h-14 sm:!px-10">
            Visit Us
          </a>
        </div>
        <a
          data-c-in
          href={BRAND.phoneTel}
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-ink/80 underline-offset-4 hover:underline"
        >
          <PhoneIcon className="h-4 w-4" /> {BRAND.phoneDisplay}
        </a>
      </div>
    </section>
  );
}
