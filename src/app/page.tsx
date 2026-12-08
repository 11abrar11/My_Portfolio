import { Hero } from "@/components/Hero/Hero";
import { AIInterview } from "@/components/Interview/AIInterview";
import { ProjectStack } from "@/components/Projects/ProjectStack";
import { TechStack } from "@/components/TechStack/TechStack";
import { Timeline } from "@/components/Timeline/Timeline";
import { HowIWork } from "@/components/Process/HowIWork";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { Navbar } from "@/components/Navbar/Navbar";
import { CustomCursor } from "@/components/CustomCursor/CustomCursor";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050507]">
      <CustomCursor />
      <Navbar />
      <Hero />
      <AIInterview />
      <ProjectStack />
      <TechStack />
      <Timeline />
      <HowIWork />
      <Contact />
      <Footer />
    </main>
  );
}
