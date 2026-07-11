import Link from "next/link";
import { ProductImage } from "@/components/ProductImage";
import { BuyButton, Badge } from "@/components/Buttons";
import type { Product } from "@/data/products";

interface ProductTileProps {
  product: Product;
}

export function ProductTile({ product }: ProductTileProps) {
  return (
    <div className="group relative aspect-square overflow-hidden rounded-2xl border border-hairline bg-surface transition-all duration-500 ease-leq lg:hover:-translate-y-1 lg:hover:border-hairline-strong lg:hover:shadow-[0_0_50px_-10px_var(--glow)]">
      <ProductImage
        src={product.images[0]}
        alt={`${product.name} — ${product.tagline}`}
        name={product.name}
        category={product.category}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="transition-transform duration-700 ease-leq lg:group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

      {product.badge ? (
        <div className="absolute left-5 top-5 sm:left-6 sm:top-6">
          <Badge emphasis>{product.badge}</Badge>
        </div>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-6 sm:p-8">
        <div>
          <h3 className="font-serif text-3xl text-text sm:text-4xl">{product.name}</h3>
          <p className="mt-1 max-w-xs text-sm text-text-dim">{product.tagline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 opacity-100 transition-all duration-500 ease-leq lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <BuyButton
            amazonUrl={product.amazonUrl}
            comingSoon={product.comingSoon}
            productName={product.name}
            className="px-5 py-2.5 text-xs"
          />
          <Link
            href={`/products/${product.slug}`}
            className="text-sm text-text underline-offset-4 transition-colors duration-300 ease-leq hover:underline"
          >
            Learn more →
          </Link>
        </div>
      </div>
    </div>
  );
}
