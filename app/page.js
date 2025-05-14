import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Skills from "@/components/Skills";
import Image from "next/image";
import { Separator } from "@/components/ui/separator"
import TechStack from "@/components/TechStack";
import About from "@/components/About";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <div className="bg-white dark:bg-[#151130]">
      <Navbar />
      <Hero />
      <Separator />
      <TechStack />
      <Separator />
      <About />
      <Separator />
      <Projects/>
      {/* <Skills /> */}
    </div>
  );
}
