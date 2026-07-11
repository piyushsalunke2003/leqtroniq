import Link from "next/link";
import type { ReactNode } from "react";

interface BaseProps {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
}

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm tracking-wide whitespace-nowrap transition-all duration-300 ease-leq";

export function PrimaryButton({
  href,
  children,
  className = "",
  external,
  ariaLabel,
}: LinkButtonProps) {
  const classes = `${baseClasses} bg-text text-bg hover:-translate-y-0.5 hover:shadow-[0_0_28px_var(--glow)] ${className}`;
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

export function SecondaryButton({
  href,
  children,
  className = "",
  external,
  ariaLabel,
}: LinkButtonProps) {
  const classes = `${baseClasses} border border-hairline text-text hover:border-hairline-strong hover:bg-white/5 ${className}`;
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

export function DisabledButton({ children, className = "", ariaLabel }: BaseProps) {
  return (
    <span
      className={`${baseClasses} cursor-not-allowed border border-hairline text-text-faint ${className}`}
      aria-disabled="true"
      aria-label={ariaLabel}
    >
      {children}
    </span>
  );
}

interface BuyButtonProps {
  amazonUrl?: string;
  comingSoon?: boolean;
  className?: string;
  variant?: "primary" | "secondary";
  productName?: string;
}

export function BuyButton({
  amazonUrl,
  comingSoon,
  className = "",
  variant = "primary",
  productName,
}: BuyButtonProps) {
  if (comingSoon || !amazonUrl) {
    return (
      <DisabledButton className={className} ariaLabel={`${productName ?? "Product"} coming soon`}>
        Coming Soon
      </DisabledButton>
    );
  }

  const ButtonComponent = variant === "primary" ? PrimaryButton : SecondaryButton;

  return (
    <ButtonComponent
      href={amazonUrl}
      external
      className={className}
      ariaLabel={`Buy ${productName ?? "this product"} on Amazon`}
    >
      Buy on Amazon
    </ButtonComponent>
  );
}

interface BadgeProps {
  children: ReactNode;
  emphasis?: boolean;
  className?: string;
}

export function Badge({ children, emphasis, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.14em] ${
        emphasis
          ? "border-text text-text"
          : "border-hairline text-text-dim"
      } ${className}`}
    >
      {children}
    </span>
  );
}
