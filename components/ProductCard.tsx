import { ProductImage } from "@/components/ProductImage";
import { BuyButton } from "@/components/Buttons";
import { CATEGORY_LABELS, formatPrice, type Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  className?: string;
  fixedWidth?: boolean;
}

export function ProductCard({ product, className = "", fixedWidth = true }: ProductCardProps) {
  return (
    <article
      className={`flex flex-col gap-4 ${fixedWidth ? "w-67.5 shrink-0 sm:w-75" : "w-full"} ${className}`}
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-hairline bg-surface">
        <ProductImage
          src={product.images[0]}
          alt={`${product.name} — ${product.tagline}`}
          name={product.name}
          category={product.category}
          sizes="300px"
        />
        {product.bestsellerRank ? (
          <div className="absolute left-4 top-4 flex h-9 items-center rounded-full border border-hairline-strong bg-bg/80 px-3 text-xs font-medium text-text backdrop-blur-sm">
            No. {product.bestsellerRank}
          </div>
        ) : null}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-[0.16em] text-text-faint">
          {CATEGORY_LABELS[product.category]}
        </span>
        <h3 className="font-serif text-2xl text-text">{product.name}</h3>
        <div className="flex items-baseline gap-2">
          {product.price ? (
            <>
              <span className="text-sm text-text">{formatPrice(product.price)}</span>
              {product.mrp ? (
                <span className="text-xs text-text-faint line-through">
                  {formatPrice(product.mrp)}
                </span>
              ) : null}
            </>
          ) : (
            <span className="text-sm text-text-dim">View price on Amazon</span>
          )}
        </div>
      </div>
      <BuyButton
        amazonUrl={product.amazonUrl}
        comingSoon={product.comingSoon}
        productName={product.name}
        variant="secondary"
        className="w-full hover:border-text! hover:bg-text! hover:text-bg!"
      />
    </article>
  );
}
