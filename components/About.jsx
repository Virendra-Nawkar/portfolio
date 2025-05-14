"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const About = () => {
    return (
        <section
            id="about"
            className="py-10 px-20 bg-white dark:bg-[#151130] text-black dark:text-white transition-colors duration-500"
        >
            <div className="max-w-6xl mx-auto text-center">
                <motion.h2
                    className="text-4xl font-bold"
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: false }} // Replay animation on each view
                >
                    About Me
                </motion.h2>

                <div className="flex flex-col-reverse lg:flex-row items-center gap-2">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: false }} // Replay animation
                        className="w-full max-w-md"
                    >
                        <Image
                            className="hidden lg:block"
                            width={300}
                            height={300}
                            src="/about-me.png"
                            alt="about-me"
                            // className="w-full h-auto object-contain"
                            priority
                        />
                    </motion.div>

                    {/* Text Content */}
                    <motion.p
                        className="text-lg leading-7 text-center lg:text-left"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: false }} // Replay animation
                    >
                        Hi, I'm{" "}
                        <span className="text-purple-500 font-semibold">Virendra Nawkar</span>, a passionate
                        Computer Science Engineering (AI & ML) student in my 6th semester. I specialize in
                        building full-stack web applications using the{" "}
                        <span className="text-blue-600 font-medium">MERN stack</span> and am also diving deep
                        into <span className="text-yellow-500 font-medium">DevOps</span> and{" "}
                        <span className="text-green-500 font-medium">DSA in C++</span>.
                        <br />
                        <br />
                        I'm driven by curiosity, a love for clean code, and a strong desire to keep improving. I’m
                        currently looking for internship and full-time opportunities where I can learn,
                        contribute, and grow as a developer.
                    </motion.p>
                </div>
            </div>
        </section>
    );
};

export default About;
