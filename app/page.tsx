import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { WhyWeExist } from "@/components/home/WhyWeExist";
import { SprintsTeaser } from "@/components/home/SprintsTeaser";
import { CaseFiles } from "@/components/home/CaseFiles";
import { HowWeWork } from "@/components/home/HowWeWork";
import { FounderNotes } from "@/components/home/FounderNotes";
import { StartCTA } from "@/components/home/StartCTA";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyWeExist />
      <SprintsTeaser />
      <CaseFiles />
      <HowWeWork />
      <FounderNotes />
      <StartCTA />
    </>
  );
}
