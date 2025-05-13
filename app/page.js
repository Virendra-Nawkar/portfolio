import Hero from "@/component/Hero";
import Navbar from "@/component/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Hero/>
    </div>
  );
}
