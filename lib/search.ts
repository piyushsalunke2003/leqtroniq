import Fuse from "fuse.js";
import { products, type Product } from "@/data/products";

const fuse = new Fuse<Product>(products, {
  keys: [
    { name: "name", weight: 0.4 },
    { name: "tagline", weight: 0.25 },
    { name: "description", weight: 0.15 },
    { name: "keyFeatures", weight: 0.1 },
    { name: "category", weight: 0.1 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
  minMatchCharLength: 2,
});

export function searchProducts(query: string): Product[] {
  const trimmed = query.trim();
  if (!trimmed) return [];
  return fuse.search(trimmed).map((result) => result.item);
}
