import { SectionHeading } from "@/components/SectionHeading";
import { ProductImage } from "@/components/ProductImage";
import { Reveal } from "@/components/Reveal";
import { getProductBySlug, type ProductCategory } from "@/data/products";

interface Frame {
  id: string;
  slug: string;
  location: string;
  span?: "big" | "tall";
}

const FRAMES: Frame[] = [
  { id: "f1", slug: "noir", location: "Marine Drive, Mumbai", span: "big" },
  { id: "f2", slug: "atlas", location: "Khardung La, Ladakh", span: "tall" },
  { id: "f3", slug: "reflex", location: "Bandra, Mumbai" },
  { id: "f4", slug: "luna", location: "Tea Estates, Munnar" },
  { id: "f5", slug: "muse", location: "Mysuru Palace" },
  { id: "f6", slug: "atlas", location: "Anjuna, Goa" },
  { id: "f7", slug: "noir", location: "Coorg" },
];

const SPAN_CLASSES: Record<string, string> = {
  big: "col-span-2 row-span-2",
  tall: "row-span-2",
};

export function Gallery() {
  return (
    <section className="border-t border-hairline bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Captured Moments"
          title="Clicked on LEQTRONIQ."
          className="mb-12"
        />
        <div className="grid grid-cols-2 auto-rows-[10rem] gap-3 sm:grid-cols-3 sm:auto-rows-[11.25rem] lg:grid-cols-4 lg:auto-rows-[12.5rem]">
          {FRAMES.map((frame, index) => {
            const product = getProductBySlug(frame.slug);
            return (
              <Reveal
                key={frame.id}
                delay={index * 0.05}
                className={`group relative overflow-hidden rounded-xl border border-hairline ${SPAN_CLASSES[frame.span ?? ""] ?? ""}`}
              >
                <div className="relative h-full w-full">
                  <ProductImage
                    src={product?.images[1] ?? product?.images[0]}
                    alt={`${product?.name ?? "LEQTRONIQ"} — ${frame.location}`}
                    name={product?.name}
                    category={product?.category as ProductCategory | undefined}
                    className="transition-transform duration-700 ease-leq group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/0 to-black/0 p-4 opacity-0 transition-opacity duration-400 ease-leq group-hover:opacity-100">
                    <div>
                      <p className="font-serif text-lg text-text">{product?.name}</p>
                      <p className="text-xs text-text-dim">{frame.location}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
