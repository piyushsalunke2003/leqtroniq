import type { Metadata } from "next";
import { PrimaryButton } from "@/components/Buttons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the LEQTRONIQ team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-5 py-32 sm:px-8">
      <span className="text-xs uppercase tracking-[0.22em] text-text-faint">
        Contact
      </span>
      <h1 className="mt-4 text-balance font-serif text-5xl text-text sm:text-6xl">
        Let&apos;s talk shop.
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-text-dim">
        Questions about a camera, warranty, or a bulk order — write to us and a
        real person on the LEQTRONIQ team will get back to you.
      </p>
      <div className="mt-10">
        <PrimaryButton href="mailto:hello@leqtroniq.com">
          hello@leqtroniq.com
        </PrimaryButton>
      </div>
    </div>
  );
}
