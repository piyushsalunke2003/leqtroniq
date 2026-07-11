import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
  as = "h2",
}: SectionHeadingProps) {
  const Heading = as;
  const alignClasses = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <Reveal className={`flex flex-col gap-4 ${alignClasses} ${className}`}>
      {eyebrow ? (
        <span className="text-xs uppercase tracking-[0.22em] text-text-faint">
          {eyebrow}
        </span>
      ) : null}
      <Heading className="text-balance text-4xl leading-tight text-text sm:text-5xl">
        {title}
      </Heading>
      {description ? (
        <p className="max-w-xl text-base leading-relaxed text-text-dim">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
