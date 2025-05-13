"use client";
import { motion, useAnimation, useInView } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGithub,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiCplusplus,
} from "react-icons/si";
import { useRef, useEffect } from "react";

const techStack = [
  { name: "React.js", icon: <FaReact className="text-blue-500" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-white" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
  { name: "Express.js", icon: <SiExpress className="text-gray-700 dark:text-gray-400" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-blue-400" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "GitHub", icon: <FaGithub className="text-gray-700 dark:text-gray-400" /> },
  { name: "C++", icon: <SiCplusplus className="text-indigo-500" /> },
  { name: "Database", icon: <FaDatabase className="text-yellow-500" /> },
];

const TechStack = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { triggerOnce: false });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  return (
    <section
      id="tech-stack"
      ref={ref}
      className="py-16 bg-white dark:bg-[#151130] text-black dark:text-white transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="text-4xl font-bold mb-8"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: -50 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 1 }}
        >
          <span className='text-[#ad34ff] text-3xl font-extrabold'>&lt;</span>
          My Tech Stack
          <span className='text-[#ad34ff] text-3xl font-extrabold'>/&gt;</span>
        </motion.h2>

        <motion.div
          className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, scale: 0.8 },
            visible: {
              opacity: 1,
              scale: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          {techStack.map((tech, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center p-4 rounded-lg shadow-lg hover:scale-110 transition-transform 
             bg-white text-black dark:bg-[#1f194a] dark:text-white"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >

              <div className="text-5xl mb-2">{tech.icon}</div>
              <p className="text-sm font-semibold">{tech.name}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
