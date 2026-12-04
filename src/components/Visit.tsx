import { gsap } from "@/lib/motion";
import { useMotion } from "@/lib/useMotion";
import { BRAND, HOURS, CHAT_LINK, DIRECTIONS_LINK, MAP_EMBED, MAILTO } from "@/lib/content";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export default function Visit() {
  const ref = useMotion<HTMLElement>((root) => {
    gsap.from(root.querySelectorAll("[data-v-in]"), {
      opacity: 0,
      y: 40,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: { trigger: root, start: "top 65%" },
    });
    gsap.fromTo(
      root.querySelector("[data-map]"),
      { clipPath: "inset(0% 0% 0% 100%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: root.querySelector("[data-map]"), start: "top 85%" } },
    );
  });

  return (
    <section
      ref={ref}
      id="visit"
      aria-labelledby="visit-title"
      className="relative overflow-hidden bg-ink px-5 py-[14vh] md:px-10 md:py-[20vh]"
    >
      <div className="mx-auto max-w-[1400px]">
        <p data-v-in className="eyebrow">
          Visit Us
        </p>
        <h2 id="visit-title" data-v-in className="display-xl mt-5 text-[clamp(3rem,8vw,8rem)] text-cream">
          Come as you are. <span className="italic text-caramel">Stay a while.</span>
        </h2>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <address data-v-in className="not-italic">
              <p className="eyebrow !text-cream/50">Find us</p>
              <p className="font-display mt-3 text-3xl leading-snug text-cream">
                {BRAND.address[0]}
                <br />
                {BRAND.address[1]}
              </p>
            </address>

            <div data-v-in className="mt-10">
              <p className="eyebrow !text-cream/50">Opening hours</p>
              <dl className="mt-3 divide-y divide-cream/10 border-y border-cream/10">
                {HOURS.map((h) => (
                  <div key={h.days} className="flex items-baseline justify-between gap-4 py-4">
                    <dt className="text-cream/70">{h.days}</dt>
                    <dd className="font-display text-xl text-cream">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div data-v-in className="mt-10 grid gap-3 sm:grid-cols-2">
              <a href={CHAT_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <WhatsAppIcon /> WhatsApp
              </a>
              <a href={BRAND.phoneTel} className="btn btn-ghost">
                <PhoneIcon /> Call
              </a>
              <a href={DIRECTIONS_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <PinIcon /> Directions
              </a>
              <a href={MAILTO} className="btn btn-ghost">
                <MailIcon /> Email
              </a>
            </div>
            <p data-v-in className="mt-6 text-sm text-cream/55">
              {BRAND.phoneDisplay} · {BRAND.email}
            </p>
          </div>

          <div data-map className="md:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] border border-cream/10 bg-roast md:aspect-auto md:h-full md:min-h-[32rem]">
              <iframe
                title="Map showing the location of Ember Coffee House in Gulberg III, Lahore"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.9)_sepia(0.35)_hue-rotate(-12deg)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
