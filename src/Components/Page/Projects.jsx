import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaInfoCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "AI Model Platform",
    description:
      "An AI-powered web platform that allows users to interact with machine learning models through a clean and intuitive interface.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Jahidsheikh-rgb/AI-Model-server.git",
    live: "https://ai-model-a6edd.web.app/",
    details:
      "This project provides an end-to-end AI model interaction system including user authentication, secure API handling, role-based access, model execution, and result visualization. The frontend is built with React and Tailwind CSS, while the backend uses Node.js, Express, and MongoDB for data and model management.",
  },
  {
    title: "Skill Swap",
    description:
      "A collaborative skill exchange platform where users can offer, request, and exchange skills with others.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Firebase"],
    github: "https://github.com/Jahidsheikh-rgb/Skill-Swap.git",
    live: "https://skill-swap-7c979.web.app/",
    details:
      "Skill Swap allows users to create profiles, list skills they can offer, and request skills they want to learn. It features smooth animations, modern UI design, and interactive components using Framer Motion. Firebase is used for authentication and deployment.",
  },
  {
    title: "Banglish Compiler",
    description:
      "A custom compiler that converts Banglish (Bangla written in English letters) into valid Bangla syntax or structured output.",
    tech: ["c++","c"],
    github: "https://github.com/hexa2024/Banglish.git",
    live: "",
    details:
      "The Banglish Compiler processes user input written in Banglish, applies lexical and syntax analysis, and converts it into structured Bangla output. This project demonstrates core compiler concepts such as tokenization, parsing, and transformation, implemented using JavaScript and Node.js.",
  },
];


const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="relative py-28 bg-base-100 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-primary/20 blur-3xl rounded-full top-1/4 right-1/4"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h3 className="text-primary font-mono tracking-widest mb-2">
            MY PROJECTS
          </h3>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Things I’ve Built
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Some of the real-world projects I’ve worked on and published on
            GitHub.
          </p>
        </motion.div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                rotateY: 10,
                rotateX: -6,
                scale: 1.05,
              }}
              className="perspective-[1200px]"
            >
              <div
                className="bg-base-100/60 backdrop-blur-xl rounded-2xl p-6 h-full
                border border-white/10
                shadow-[0_30px_80px_rgba(0,0,0,0.35)]
                transition-all duration-300 flex flex-col"
              >
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mb-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-primary flex-1 hover:scale-110 transition-all duration-300"
                  >
                    <FaGithub /> GitHub
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary flex-1 hover:scale-110 transition-all duration-300"
                    >
                      <FaExternalLinkAlt /> Live
                    </a>
                  )}
                </div>

                {/* MORE DETAILS BUTTON */}
              </div>
            </motion.div>
          ))}
        </div>
        <Link
          to="/AllProjects"
          className="group relative z-10 m-12 w-xl flex items-center gap-2 overflow-hidden rounded-full bg-secondary px-8 py-3 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl mx-auto"
        >
          
          <div className="absolute -left-20 top-0 h-full w-10 skew-x-[25deg] bg-white opacity-20 blur-md transition-all duration-500 ease-in-out group-hover:left-[120%]"></div>

          <FaInfoCircle className="animate-pulse group-hover:animate-none" />

          <span className="font-semibold tracking-wide">More Details</span>
        </Link>
      </div>
    </section>
  );
};

export default Projects;
