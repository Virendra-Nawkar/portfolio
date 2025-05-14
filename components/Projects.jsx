"use client";
import React from 'react';
import { motion } from "framer-motion";

// ✅ Project data
const projectsData = [
  {
    id: 1,
    title: "StudyTree",
    description: "A fully responsive MERN stack-based course-selling platform with instructor and student panels, secure payments, and progress tracking.",
    imgUrl: "/Projects/Pr-lms.png",
    previewUrl: "https://lms.virpages.com/",
    gitUrl: "https://github.com/Virendra-Nawkar/LMS-Production",
    tag: ["All", "Web", "Phone"],
  },
  {
    id: 2,
    title: "Portfolio Website",
    description: "A personal portfolio showcasing projects and skills.",
    imgUrl: "/Projects/Pr-New-Port.png",
    gitUrl: "https://github.com/Virendra-Nawkar/virpages.com",
    previewUrl: "https://virpages.com/",
    tag: ["All", "Web"],
  },
  {
    id: 3,
    title: "Get Me a Chai",
    description: "A page where users can contribute to the creator using Razorpay integration and GitHub OAuth authentication.",
    imgUrl: "/Projects/Pr-GetmeChai.png",
    tag: ["All", "Phone"],
  },
  {
    id: 4,
    title: "PassOP",
    description: "A password manager to save, edit, and delete passwords stored in localhost and database.",
    imgUrl: "/Projects/Pr-PassOp.png",
    tag: ["All", "Web"],
  },
  {
    id: 5,
    title: "Linktree Clone",
    description: "A clone of Linktree allowing users to create their own landing page.",
    imgUrl: "/Projects/Pr-Linktree.png",
    tag: ["All", "Web"],
  },
  {
    id: 6,
    title: "Spotify Clone",
    description: "A basic Spotify clone with dynamic song addition and automatic playlist creation.",
    imgUrl: "/Projects/Pr-Spotify.png",
    tag: ["All", "Phone"],
  },
  {
    id: 7,
    title: "Portfolio Website - From Scratch",
    description: "A personal portfolio showcasing projects and skills.",
    imgUrl: "/Projects/Pr-Port-Scratch.png",
    tag: ["All", "Phone", "Web"],
  },
];

const Projects = () => {
  return (
    <div className="px-4 py-8">
      <motion.h2
        className="text-4xl font-bold mb-10 text-center text-gray-800 dark:text-gray-100"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false }}
      >
        Projects
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="card w-80 bg-base-100 dark:bg-[#2f266e] shadow-md border border-gray-200 dark:border-gray-700 transition-all"
          >
            <figure className="px-4 pt-4">
              <img
                src={project.imgUrl}
                alt={project.title}
                className="rounded-xl h-48 object-cover w-full"
                onError={(e) => {
                  e.target.src = "/images/placeholder.png";
                }}
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title text-gray-900 dark:text-white">{project.title}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">{project.description}</p>
              <div className="card-actions mt-4">
                <a
                  href={project.previewUrl || "https://virpages.com/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Preview
                </a>
                <a
                  href={project.gitUrl || "https://github.com/Virendra-Nawkar"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
