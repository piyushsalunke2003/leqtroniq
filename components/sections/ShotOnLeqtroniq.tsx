import { SectionHeading } from "@/components/SectionHeading";
import { ShotCarousel, type ShotSlide } from "@/components/ShotCarousel";

const SLIDES: ShotSlide[] = [
  {
    id: "noir-bandra",
    videoSrc: "/films/1.mp4",
    caption: "Film · Noir — Midnight in Bandra",
    duration: 6000,
  },
  {
    id: "reflex-mumbai",
    videoSrc: "/films/2.mp4",
    caption: "Film · Reflex — Local Trains, Mumbai",
    duration: 6000,
  },
  {
    id: "atlas-ladakh",
    videoSrc: "/films/3.mp4",
    caption: "Film · Atlas — Passes of Ladakh",
    duration: 6000,
  },
  {
    id: "luna-munnar",
    videoSrc: "/films/4.mp4",
    caption: "Film · Luna — Night in Munnar",
    duration: 6000,
  },
  {
    id: "muse-mysuru",
    videoSrc: "/films/5.mp4",
    caption: "Film · Muse — Palace Lights, Mysuru",
    duration: 6000,
  },
];

export function ShotOnLeqtroniq() {
  return (
    <section id="shot" className="scroll-mt-24 border-t border-hairline bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Shot on LEQTRONIQ"
          title="Frames from the field."
          description="Real footage, real creators. Shot handheld, in the monsoon, at 4am, wherever the story was."
          className="mb-14"
        />
      </div>
      <ShotCarousel slides={SLIDES} />
    </section>
  );
}
