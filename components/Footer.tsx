import Image from "next/image";
import Link from "next/link";
import { getLineupProducts } from "@/data/products";

const EXPLORE_LINKS = [
  { label: "Shot on LEQTRONIQ", href: "/#shot" },
  { label: "Bestsellers", href: "/#bestsellers" },
  { label: "Digicam", href: "/#digicam" },
  { label: "Why LEQTRONIQ", href: "/#why" },
  { label: "All Cameras", href: "/products" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Amazon Store", href: "#" },
];

export function Footer() {
  const lineup = getLineupProducts();

  return (
    <footer className="border-t border-hairline bg-bg">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-5">
            <Image
              src="/logo.png"
              alt="LEQTRONIQ"
              width={168}
              height={44}
              className="h-7 w-auto invert"
            />
            <p className="max-w-xs text-sm leading-relaxed text-text-dim">
              Cameras designed and engineered for creators who shoot every day.
              Built in India, obsessed with every frame.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.18em] text-text-faint">
              Cameras
            </span>
            <ul className="flex flex-col gap-3">
              {lineup.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-sm text-text-dim transition-colors duration-300 ease-leq hover:text-text"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.18em] text-text-faint">
              Explore
            </span>
            <ul className="flex flex-col gap-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-dim transition-colors duration-300 ease-leq hover:text-text"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.18em] text-text-faint">
              Support
            </span>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-text-dim transition-colors duration-300 ease-leq hover:text-text"
                >
                  Contact us
                </Link>
              </li>
              <li>
                <a
                  href="mailto:hello@leqtroniq.com"
                  className="text-sm text-text-dim transition-colors duration-300 ease-leq hover:text-text"
                >
                  hello@leqtroniq.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-faint">© 2026 LEQTRONIQ. All rights reserved.</p>
          <ul className="flex items-center gap-6">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-xs uppercase tracking-[0.14em] text-text-faint transition-colors duration-300 ease-leq hover:text-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="relative mt-4 select-none overflow-hidden"
        style={{ height: "clamp(80px, 16vw, 230px)" }}
        aria-hidden="true"
      >
        <span
          className="absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap font-serif leading-none"
          style={{
            fontSize: "clamp(90px, 21vw, 300px)",
            backgroundImage:
              "linear-gradient(to bottom, rgba(245,245,245,0.85) 0%, rgba(245,245,245,0.15) 70%, rgba(245,245,245,0) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          LEQTRONIQ
        </span>
      </div>
    </footer>
  );
}
