import { HeroSection } from "@/components/sections/HeroSection";
import WhatWeBuild from "@/components/sections/WhatWeBuild";
import HowWeWork from "@/components/sections/HowWeWork";
import OurWork from "@/components/sections/OurWork";
import WhyBuildAI from "@/components/sections/WhyBuildAI";
import Pricing from "@/components/sections/Pricing";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col w-full overflow-hidden bg-black text-white">
      <HeroSection />
      <WhatWeBuild />
      <HowWeWork />
      <OurWork />
      <WhyBuildAI />
      <Pricing />
      <CTASection />
    </main>
  );
}
