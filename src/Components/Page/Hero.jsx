import React from "react";
import { motion } from "framer-motion";
import img from "../../assets/Jahid.png";
import { Link } from "react-router-dom";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center bg-[#050505] px-6 lg:px-20 overflow-hidden">

      {/* Glow Background */}
      <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] bg-cyan-500/10 blur-[140px] rounded-full" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center w-full max-w-7xl mx-auto z-10">

        {/* LEFT CONTENT */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="order-2 lg:order-1"
        >
          <motion.h2
            variants={item}
            className="text-cyan-400 font-mono tracking-widest mb-4"
          >
            HELLO, I AM
          </motion.h2>

          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl font-black text-white leading-tight"
          >
            Jahid{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
              Sheikh
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-gray-400 text-lg md:text-xl leading-relaxed max-w-lg"
          >
            A Full Stack Developer specializing in building digital experiences
            that are functional, beautiful, and user-centered.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            variants={item}
            className="mt-12 flex flex-wrap gap-5"
          >
            <Link
              to="/AllProjects"
              className="px-10 py-4 border border-white/15 text-white font-bold rounded-full
              hover:bg-white/10 hover:scale-105
              transition-all duration-300 shadow-md"
            >
              View Projects
            </Link>

            {/* <a
              href="/resume.pdf"
              className="px-10 py-4 bg-cyan-500 text-black font-bold rounded-full
              hover:bg-cyan-400 hover:scale-105
              transition-all duration-300 shadow-lg"
            >
              Download CV
            </a> */}
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotateY: 30 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end perspective-[1200px]"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative group"
          >
            {/* Glow Border */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600
              rounded-2xl blur opacity-30 group-hover:opacity-80 transition duration-700" />

            <div className="relative w-72 h-80 md:w-96 md:h-[450px]
              bg-gray-900 rounded-2xl overflow-hidden border border-white/10">
              
              <img
                src={img}
                alt="Jahid Sheikh"
                className="w-full h-full object-cover grayscale
                hover:grayscale-0 hover:scale-105
                transition-all duration-700"
              />

            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;