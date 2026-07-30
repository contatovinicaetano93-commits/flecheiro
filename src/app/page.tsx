import { Header } from "@/components/layout/Header";
import { GuideRail } from "@/components/layout/GuideRail";
import { BootIntro } from "@/components/ui/BootIntro";
import { Metrics } from "@/components/ui/Counter";
import { Hero } from "@/components/sections/Hero";
import { Diagnosis } from "@/components/sections/Diagnosis";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { Method } from "@/components/sections/Method";
import { TargetQuest } from "@/components/sections/TargetQuest";
import { Solutions } from "@/components/sections/Solutions";
import { Cases } from "@/components/sections/Cases";
import { Diff } from "@/components/sections/Diff";
import { FAQ } from "@/components/sections/FAQ";
import { CTA, Footer } from "@/components/sections/CTA";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { ArrowCursor } from "@/components/ui/ArrowCursor";
import { metrics } from "@/lib/content";

export default function Home() {
  return (
    <>
      <BootIntro />
      <Header />
      <GuideRail />
      <ArrowCursor />
      <main>
        <Hero />
        <Metrics items={metrics} />
        <Diagnosis />
        <WhoWeAre />
        <Method />
        <TargetQuest />
        <Solutions />
        <Cases />
        <Diff />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
