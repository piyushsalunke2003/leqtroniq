import { SectionHeading } from "@/components/SectionHeading";
import { ProductTile } from "@/components/ProductTile";
import { Reveal } from "@/components/Reveal";
import { getLineupProducts } from "@/data/products";

export function Lineup() {
  const lineup = getLineupProducts();

  return (
    <section id="lineup" className="scroll-mt-24 border-t border-hairline bg-bg px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Lineup"
          title="Four cameras. No compromises."
          description="Each one built around a single obsession — real optical glass, creator-first controls, and enough battery to outlast the shoot."
          className="mb-14"
        />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {lineup.map((product, index) => (
            <Reveal key={product.slug} delay={index * 0.08}>
              <ProductTile product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
