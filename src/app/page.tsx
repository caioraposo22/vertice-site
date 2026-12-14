import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { DevConfigNotice } from "@/components/layout/DevConfigNotice";
import { Hero } from "@/components/sections/Hero";
import { Specialties } from "@/components/sections/Specialties";
import { Projects } from "@/components/sections/Projects";
import { Brindes } from "@/components/sections/Brindes";
import { Differentials } from "@/components/sections/Differentials";
import { CallToAction } from "@/components/sections/CallToAction";
import { Contact } from "@/components/sections/Contact";
import { Engineering } from "@/components/sections/Engineering";
import { MetalDefs } from "@/components/ui/MetalV";

export default function HomePage() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-brand focus:px-4 focus:py-3 focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <MetalDefs />
      <Header />
      <main id="conteudo">
        <Hero />
        <Specialties />
        <Engineering />
        <Projects />
        <Brindes />
        <Differentials />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <DevConfigNotice />
    </>
  );
}
