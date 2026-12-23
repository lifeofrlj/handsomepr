import type { Metadata } from "next";

import { Footer } from "@/components/footer";
import { LogoBar } from "@/components/nav";
import {
  CnnFeature,
  FounderNote,
  LandingClosing,
  NotForEveryone,
  Results,
  Testimonials,
  TextWall,
  VslHero,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "Build A Badass Physique",
  description: "Watch how Team Handsome PR helps men look, feel and become badass, then apply for coaching.",
  robots: { index: false, follow: false },
};

export default function VslPage() {
  return (
    <>
      <LogoBar />
      <main>
        <VslHero />
        <Results landing />
        <NotForEveryone />
        <Testimonials />
        <TextWall landing />
        <FounderNote />
        <CnnFeature />
        <LandingClosing />
      </main>
      <Footer landing />
    </>
  );
}
