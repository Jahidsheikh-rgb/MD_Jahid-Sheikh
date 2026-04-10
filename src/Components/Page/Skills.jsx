import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt,
  FaChartBar, FaLanguage, FaBrain
} from "react-icons/fa";
import {
  SiTailwindcss, SiMongodb, SiExpress, SiC, SiCplusplus, SiPython, SiScikitlearn
} from "react-icons/si";
import { Link } from "react-router-dom";

// Technical skills
const skills = [
  { name: "HTML5", icon: <FaHtml5 />, level: "Advanced" },
  { name: "CSS3", icon: <FaCss3Alt />, level: "Advanced" },
  { name: "JavaScript", icon: <FaJs />, level: "Advanced" },
  { name: "React", icon: <FaReact />, level: "Intermediate" },
  { name: "Node.js", icon: <FaNodeJs />, level: "Intermediate" },
  { name: "Express.js", icon: <SiExpress />, level: "Intermediate" },
  { name: "MongoDB", icon: <SiMongodb />, level: "Intermediate" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, level: "Advanced" },
  { name: "Git", icon: <FaGitAlt />, level: "Intermediate" },
  { name: "C", icon: <SiC />, level: "Intermediate" },
  { name: "C++", icon: <SiCplusplus />, level: "Intermediate" },
  { name: "Python", icon: <SiPython />, level: "Intermediate" },
  { name: "Statistics", icon: <FaChartBar />, level: "Intermediate" },
  { name: "Machine Learning", icon: <SiScikitlearn />, level: "Intermediate" },
  { name: "NLP", icon: <FaLanguage />, level: "Beginner" },
  { name: "Deep Learning", icon: <FaBrain />, level: "Beginner" },
];

const Skills = () => {

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.85 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 12
      }
    }
  };

  const buttonVariants = {
    animate: {
      y: [0, -6, 0],
      scale: [1, 1.05, 1],
      transition: {
        repeat: Infinity,
        duration: 2
      }
    }
  };

  return (
    <section className="relative py-28 bg-base-100 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-primary/20 blur-3xl rounded-full top-1/3 left-1/4"></div>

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
            MY SKILLS
          </h3>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Technologies & Languages
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Tools and programming languages I use to build modern, scalable,
            and high-performance applications.
          </p>
        </motion.div>

        {/* SKILLS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              whileHover={{ scale: 1.08 }}
            >
              <div className="bg-base-100/70 backdrop-blur-xl rounded-2xl p-6 text-center border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300">
                
                <div className="text-5xl text-primary mb-4">
                  {skill.icon}
                </div>

                <h4 className="font-semibold text-lg">
                  {skill.name}
                </h4>

                <p className="text-sm opacity-70 mt-1">
                  {skill.level}
                </p>

              </div>
            </motion.div>
          ))}
        </div>

        {/* BUTTON */}
        <motion.div
          variants={buttonVariants}
          animate="animate"
          className="flex justify-center mt-20"
        >
          <Link
            to="/skills"
            className="btn btn-primary px-12 py-3 rounded-xl text-lg shadow-lg hover:scale-105 transition"
          >
            More Details
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;