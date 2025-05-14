"use client";
import React from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col-reverse lg:flex-row items-center justify-center gap-12 px-6 sm:px-10 lg:px-16 py-12 lg:py-20 dark:bg-[#151130] bg-white transition-colors duration-500"
    >
      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-full lg:w-1/2 text-center lg:text-left"
      >
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-600">
            Hello, I'm Virendra
          </span>
          <br />
          <TypeAnimation
            sequence={["Web Developer", 1000, "Figma Designer", 1000, "UI/UX Designer", 1000]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="block mt-2 text-blue-600 dark:text-purple-300 text-2xl sm:text-3xl font-medium"
          />
        </h1>

        <p className="mt-6 text-base sm:text-lg lg:text-xl text-gray-700 dark:text-gray-300">
          Passionate MERN Stack Developer with a strong foundation in building scalable and
          user-friendly web applications. I enjoy transforming ideas into reality through code,
          constantly learning new technologies, and taking on challenging projects. Currently seeking
          opportunities to further enhance my skills and contribute to impactful projects as an intern.
        </p>

        <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
          <Button
            className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 hover:bg-slate-200 text-white px-6 py-3 rounded-full transition"
            variant="outline"
          >
            Hire Me
          </Button>

          <Button
            onClick={() => {
              const link = document.createElement("a");
              link.href = "https://drive.google.com/uc?export=download&id=1fl-nqCoaGON8VbIxYlSyQsRlk2fuqKUi";
              link.download = "Virendra - CV.pdf";
              link.click();
            }}
            className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 hover:bg-slate-200 text-white px-6 py-3 rounded-full transition"
            variant="outline"
          >
            Download CV
          </Button>
        </div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full lg:w-1/2 flex justify-center relative"
      >
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-[400px] lg:h-[400px]">
          {/* Animated Background - Bigger */}
          <Image
            src="/animated-bg.svg"
            alt="animated background"
            layout="fill"
            className="object-contain absolute animate-pulse"
            priority
          />

          {/* Avatar - Normal size */}
          <Image
            src="/Avatar.png"
            alt="Virendra Avatar"
            layout="fill"
            className="object-contain absolute scale-70"
            priority
          />
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;



// qwiklabs-gcp-03-2806a869bc9e