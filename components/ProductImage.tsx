"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductCategory } from "@/data/products";

interface ProductImageProps {
  src?: string;
  alt: string;
  name?: string;
  category?: ProductCategory;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

const CATEGORY_TINTS: Record<ProductCategory, string> = {
  cinematic: "#1c1c1c",
  hybrid: "#191919",
  travel: "#171717",
  camcorder: "#1a1a1a",
  vlogging: "#181818",
  pocket: "#151515",
};

export function ProductImage({
  src,
  alt,
  name,
  category,
  fill = true,
  width,
  height,
  className = "",
  priority,
  sizes,
}: ProductImageProps) {
  const [errored, setErrored] = useState(!src);

  if (errored || !src) {
    const tint = category ? CATEGORY_TINTS[category] : "#161616";
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-surface ${className}`}
        style={{
          backgroundImage: `radial-gradient(circle at 50% 32%, ${tint} 0%, #0a0a0a 78%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <div className="film-grain" />
        {name ? (
          <span className="select-none px-4 text-center font-serif text-2xl uppercase tracking-[0.18em] text-white/[0.08] sm:text-4xl">
            {name}
          </span>
        ) : null}
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "100vw"}
        className={`object-cover ${className}`}
        priority={priority}
        onError={() => setErrored(true)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 800}
      height={height ?? 800}
      className={className}
      priority={priority}
      onError={() => setErrored(true)}
    />
  );
}
