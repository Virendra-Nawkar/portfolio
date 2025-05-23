"use client";
import React from "react";
import { motion } from "framer-motion";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

// ✅ Project data
const projectsData = [
    {
        id: 1,
        title: "StudyTree",
        description: "MERN stack course platform with instructor & student panels.",
        imgUrl: "/Projects/Pr-lms.png",
        previewUrl: "https://lms.virpages.com/",
        gitUrl: "https://github.com/Virendra-Nawkar/LMS-Production",
    },
    {
        id: 2,
        title: "Portfolio Website",
        description: "Personal portfolio showcasing projects and skills.",
        imgUrl: "/Projects/Pr-New-Port.png",
        previewUrl: "https://port.virpages.com/",
        gitUrl: "https://github.com/Virendra-Nawkar/virpages.com",
    },
    {
        id: 3,
        title: "Get Me a Chai",
        description: "Razorpay integrated contribution page with GitHub OAuth.",
        imgUrl: "/Projects/Pr-GetmeChai.png",
        previewUrl: "https://getmechai.virpages.com/",
        gitUrl: "https://github.com/Virendra-Nawkar/",
    },
    {
        id: 4,
        title: "PassOP",
        description: "Password manager to save and manage credentials.",
        imgUrl: "/Projects/Pr-PassOp.png",
        // previewUrl: "https://passop.com/",
        gitUrl: "https://github.com/Virendra-Nawkar/",
    },
    {
        id: 6,
        title: "Spotify Clone",
        description: "Basic clone with dynamic songs and playlists.",
        imgUrl: "/Projects/Pr-Spotify.png",
        // previewUrl: "https://spotifyclone.com/",
        gitUrl: "https://github.com/Virendra-Nawkar/",
    },
    {
        id: 7,
        title: "Portfolio From Scratch",
        description: "Hand-built portfolio project from scratch.",
        imgUrl: "/Projects/Pr-Port-Scratch.png",
        previewUrl: "https://virpages.com/",
        gitUrl: "https://github.com/Virendra-Nawkar/PortfolioFromScratch",
    },

    {
        id: 7,
        title: "Portfolio From Scratch",
        description: "Hand-built portfolio project from scratch.",
        imgUrl: "/Projects/Pr-Port-Scratch.png",
        previewUrl: "https://virpages.com/",
        gitUrl: "https://github.com/Virendra-Nawkar/PortfolioFromScratch",
    },
];

// ✅ Component
const Projects = () => {
    return (
        <div className="px-4 py-8" id="projects">
            <motion.h2
                className="text-4xl font-bold mb-10 text-center text-gray-800 dark:text-white"
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false }}
            >
                Projects
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 justify-items-center">
                {projectsData.map((project) => (
                    <motion.div
                        key={project.id}
                        className="w-80 bg-[#2f266e] dark:bg-[#2f266e] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: false }}
                    >
                        <div className="relative h-52 md:h-64 group">
                            <Image
                                src={project.imgUrl}
                                alt={project.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                quality={75}
                                priority={project.id <= 3} // Load first 3 images immediately
                            />

                            {/* Image Overlay */}
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/70 transition-all duration-300 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100">
                                {project.previewUrl && (
                                    <button
                                        onClick={() => window.open(project.previewUrl, "_blank")}
                                        className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all"
                                    >
                                        <EyeIcon className="h-6 w-6 text-white" />
                                    </button>
                                )}

                                {project.gitUrl && (
                                    <button
                                        onClick={() => window.open(project.gitUrl, "_blank")}
                                        className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all"
                                    >
                                        <CodeBracketIcon className="h-6 w-6 text-white" />
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="dark:bg-[#2f266e] p-4 text-white">
                            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                            <p className="text-sm text-gray-400 line-clamp-2">
                                {project.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
