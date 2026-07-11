import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

interface WhyItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ITEMS: WhyItem[] = [
  {
    title: "Real optical zoom",
    description: "Noir's 10X and Atlas's 5X are true optical glass — not a digital crop pretending to be one.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="11" cy="11" r="3.2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M20 20L16 16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "8K & IR night vision",
    description: "Luna shoots 8K by day and keeps rolling in infrared long after the light is gone.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Creator-first design",
    description: "Flip screens, webcam mode, and cameras that keep recording while they charge.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="16" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8 20H16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M12 16V20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Everything in the box",
    description: "SD cards, spare batteries, and camera bags — included, not upsold.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 8L12 4L20 8L12 12L4 8Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M4 8V16L12 20L20 16V8" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M12 12V20" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    title: "Honest pricing",
    description: "No inflated MRPs to discount later. What you see is what you pay.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3L20 6V11C20 16 16.5 19.5 12 21C7.5 19.5 4 16 4 11V6L12 3Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M9 12L11 14L15.5 9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Backed in India",
    description: "Local support, local warranty. Someone always picks up the phone.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 21C12 21 19 15.5 19 10A7 7 0 0 0 5 10C5 15.5 12 21 12 21Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
];

export function WhyUs() {
  return (
    <section id="why" className="scroll-mt-24 border-t border-hairline bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why LEQTRONIQ"
          title="Built by people who shoot every day."
          align="center"
          className="mb-14"
        />
        <div className="grid grid-cols-1 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline sm:grid-cols-2 sm:divide-x lg:grid-cols-3">
          {ITEMS.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <div className="group relative flex h-full flex-col gap-4 p-8 transition-colors duration-500 ease-leq hover:bg-white/[0.02]">
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-leq group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.07), transparent 65%)",
                  }}
                />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-hairline text-text">
                  {item.icon}
                </div>
                <h3 className="relative font-serif text-xl text-text">{item.title}</h3>
                <p className="relative text-sm leading-relaxed text-text-dim">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
