import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProductImage } from "@/components/ProductImage";
import { BuyButton, Badge } from "@/components/Buttons";
import { Reveal } from "@/components/Reveal";
import {
  CATEGORY_LABELS,
  formatPrice,
  getProductBySlug,
  products,
} from "@/data/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Camera not found" };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} — LEQTRONIQ`,
      description: product.description,
      images: product.images[0] ? [{ url: product.images[0] }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    brand: { "@type": "Brand", name: "LEQTRONIQ" },
    category: CATEGORY_LABELS[product.category],
    ...(product.amazonUrl && !product.comingSoon
      ? {
          offers: {
            "@type": "Offer",
            url: product.amazonUrl,
            priceCurrency: "INR",
            ...(product.price ? { price: product.price } : {}),
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-24 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/products"
        className="text-sm text-text-dim transition-colors duration-300 ease-leq hover:text-text"
      >
        ← All cameras
      </Link>

      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-hairline bg-surface">
            <ProductImage
              src={product.images[0]}
              alt={`${product.name} — ${product.tagline}`}
              name={product.name}
              category={product.category}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>
          {product.images.length > 1 ? (
            <div className="mt-4 grid grid-cols-3 gap-3">
              {product.images.slice(1).map((image, index) => (
                <div
                  key={image}
                  className="relative aspect-square overflow-hidden rounded-xl border border-hairline bg-surface"
                >
                  <ProductImage
                    src={image}
                    alt={`${product.name} detail ${index + 2}`}
                    name={product.name}
                    category={product.category}
                    sizes="200px"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            {product.badge ? <Badge emphasis>{product.badge}</Badge> : null}
            <Badge>{CATEGORY_LABELS[product.category]}</Badge>
          </div>

          <div>
            <h1 className="text-balance font-serif text-4xl text-text sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-2 text-lg text-text-dim">{product.tagline}</p>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-text-dim">
            {product.description}
          </p>

          <div className="flex items-baseline gap-3">
            {product.price ? (
              <>
                <span className="text-2xl text-text">{formatPrice(product.price)}</span>
                {product.mrp ? (
                  <span className="text-sm text-text-faint line-through">
                    {formatPrice(product.mrp)}
                  </span>
                ) : null}
              </>
            ) : product.comingSoon ? (
              <span className="text-lg text-text-dim">Coming soon</span>
            ) : (
              <span className="text-lg text-text-dim">View price on Amazon</span>
            )}
          </div>

          <BuyButton
            amazonUrl={product.amazonUrl}
            comingSoon={product.comingSoon}
            productName={product.name}
            className="w-fit px-8 py-3.5 text-sm"
          />

          <div className="grid grid-cols-3 gap-4 border-y border-hairline py-6">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-text-faint">Video</p>
              <p className="mt-1 font-serif text-lg text-text">{product.videoRes}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-text-faint">Photo</p>
              <p className="mt-1 font-serif text-lg text-text">{product.photoRes}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-text-faint">Zoom</p>
              <p className="mt-1 font-serif text-lg text-text">{product.zoom}</p>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-text">Key features</h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {product.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-text-dim">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-faint" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-text">Specifications</h2>
            <dl className="mt-4 divide-y divide-hairline border-t border-hairline">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-6 py-3">
                  <dt className="text-sm text-text-faint">{spec.label}</dt>
                  <dd className="text-right text-sm text-text">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
