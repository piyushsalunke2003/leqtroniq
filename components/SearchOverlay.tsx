"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { searchProducts } from "@/lib/search";
import { CATEGORY_LABELS } from "@/data/products";
import { ProductImage } from "@/components/ProductImage";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const results = useMemo(() => searchProducts(query), [query]);

  useEffect(() => {
    if (open) {
      queueMicrotask(() => setQuery(""));
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const transition = shouldReduceMotion ? { duration: 0 } : { duration: 0.3, ease: [0.22, 0.9, 0.24, 1] as const };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search LEQTRONIQ"
          className="fixed inset-0 z-50 bg-bg/97 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transition}
        >
          <div className="mx-auto flex h-full max-w-3xl flex-col px-5 pt-24 pb-10 sm:pt-32">
            <div className="flex items-center gap-4 border-b border-hairline pb-4">
              <SearchIcon />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search cameras, features, categories..."
                className="w-full bg-transparent text-xl text-text placeholder:text-text-faint focus:outline-none sm:text-2xl"
                aria-label="Search products"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline text-text transition-colors duration-300 ease-leq hover:border-hairline-strong"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="mt-8 flex-1 overflow-y-auto">
              {query.trim() === "" ? (
                <p className="text-sm text-text-faint">
                  Try &ldquo;zoom&rdquo;, &ldquo;night vision&rdquo;, or a camera name.
                </p>
              ) : results.length === 0 ? (
                <p className="text-sm text-text-faint">No cameras match &ldquo;{query}&rdquo;.</p>
              ) : (
                <ul className="flex flex-col gap-2">
                  {results.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-4 rounded-xl border border-transparent p-3 transition-colors duration-300 ease-leq hover:border-hairline hover:bg-white/[0.03]"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                          <ProductImage
                            src={product.images[0]}
                            alt={product.name}
                            name={product.name}
                            category={product.category}
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-serif text-lg text-text">{product.name}</span>
                          <span className="text-xs uppercase tracking-[0.14em] text-text-faint">
                            {CATEGORY_LABELS[product.category]}
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0 text-text-faint">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
