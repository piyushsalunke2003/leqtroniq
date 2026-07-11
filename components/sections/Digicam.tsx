import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductImage } from "@/components/ProductImage";
import { PrimaryButton, SecondaryButton } from "@/components/Buttons";
import { getPocketProducts } from "@/data/products";

const SPECS = [
  { label: "Keychain-ready", value: "Charm" },
  { label: "Slide-open shutter", value: "Blush" },
  { label: "Flip-up screen", value: "Playz" },
  { label: "Ships with extras", value: "All three" },
];

export function Digicam() {
  const pocket = getPocketProducts();
  const hero = pocket[1] ?? pocket[0];

  return (
    <section id="digicam" className="scroll-mt-24 border-t border-hairline bg-bg py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-hairline bg-surface">
            <ProductImage
              src={hero?.images[0]}
              alt={hero ? `${hero.name} pocket camera` : "Pocket camera"}
              name={hero?.name}
              category={hero?.category}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div
              className="pointer-events-none absolute inset-8 animate-slow-spin rounded-full border border-white/20"
              style={{ borderStyle: "dashed" }}
              aria-hidden="true"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Digicam Line"
            title="Nostalgia, re-engineered."
            description="Early-2000s digicam soul, rebuilt with modern sensors and glass. Small enough to forget you're carrying it, until the shot needs it."
          />

          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline">
              {SPECS.map((spec) => (
                <div key={spec.label} className="flex flex-col gap-1 bg-bg p-5">
                  <dt className="text-xs uppercase tracking-[0.14em] text-text-faint">
                    {spec.label}
                  </dt>
                  <dd className="font-serif text-lg text-text">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.2} className="flex flex-wrap items-center gap-4">
            <PrimaryButton href="mailto:hello@leqtroniq.com?subject=Notify%20me%20%E2%80%94%20Pocket%20line">
              Notify me
            </PrimaryButton>
            <SecondaryButton href="/products">See the pocket line</SecondaryButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
