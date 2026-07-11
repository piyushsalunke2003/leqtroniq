import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import { getBestsellers } from "@/data/products";

export function Bestsellers() {
  const bestsellers = getBestsellers();

  return (
    <section
      id="bestsellers"
      className="scroll-mt-24 border-t border-hairline bg-bg py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Bestsellers"
          title="What creators reach for first."
          className="mb-12"
        />
      </div>
      <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8">
        {bestsellers.map((product) => (
          <div key={product.slug} className="snap-start">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
