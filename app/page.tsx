import { Hero } from "@/components/sections/Hero";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { Lineup } from "@/components/sections/Lineup";
import { ShotOnLeqtroniq } from "@/components/sections/ShotOnLeqtroniq";
import { Bestsellers } from "@/components/sections/Bestsellers";
import { Digicam } from "@/components/sections/Digicam";
import { Gallery } from "@/components/sections/Gallery";
import { WhyUs } from "@/components/sections/WhyUs";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <Lineup />
      <ShotOnLeqtroniq />
      <Bestsellers />
      <Digicam />
      <Gallery />
      <WhyUs />
    </>
  );
}
