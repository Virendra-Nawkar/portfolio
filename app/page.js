import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Skills from "@/components/Skills";
import Image from "next/image";
import { Separator } from "@/components/ui/separator"
import TechStack from "@/components/TechStack";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import EmailSection from "@/components/EmailSection";

export default function Home() {
  return (
    <div className="bg-white dark:bg-[#151130]">
      <Navbar />
      <Hero />
      <Separator className="bg-black/30 dark:bg-white/10 h-[1px]" />
      <TechStack />
      <Separator className="bg-black/30 dark:bg-white/10 h-[1px]" />
      <About />
      <Separator className="bg-black/30 dark:bg-white/10 h-[1px]" />
      <Projects />
      <Separator className="bg-black/30 dark:bg-white/10 h-[1px]" />
      <EmailSection/>
      <Separator className="bg-black/30 dark:bg-white/10 h-[1px]" />
      <Footer />
    </div>
  );
}
