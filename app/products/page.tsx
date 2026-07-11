import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Cameras",
  description:
    "The full LEQTRONIQ camera lineup — cinematic, hybrid, travel, camcorder, vlogging, and pocket cameras.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-24 sm:px-8">
      <h1 className="max-w-2xl text-balance font-serif text-5xl text-text sm:text-6xl">
        Every camera we make.
      </h1>
      <p className="mt-4 max-w-xl text-text-dim">
        From flagship cinematic bodies to the pocket line, one place to see it all.
      </p>
      <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <Reveal key={product.slug} delay={(index % 3) * 0.06}>
            <ProductCard product={product} fixedWidth={false} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
