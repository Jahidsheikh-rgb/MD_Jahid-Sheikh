import React from "react";
import { motion } from "framer-motion";
import img from "../../assets/Jahid2.png";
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
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const Page = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-base-100 overflow-hidden px-6">

      {/* Background Glow */}
      <div className="absolute w-[450px] h-[450px] bg-primary/20 blur-3xl rounded-full top-1/4 left-1/4"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl w-full">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotateY: 60 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1 }}
          whileHover={{ rotateY: 15, rotateX: -10, scale: 1.05 }}
          className="flex justify-center perspective-[1200px]"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-3xl bg-base-100/60 backdrop-blur-xl
            shadow-[0_30px_80px_rgba(0,0,0,0.35)] p-4"
          >
            <img
              src={img}
              alt="Jahid Sheikh"
              className="w-80 h-80 object-cover rounded-2xl"
            />
            <div className="absolute inset-0 rounded-3xl border border-primary/40"></div>
          </motion.div>
        </motion.div>

        {/* TEXT CONTENT */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.h3
            variants={item}
            className="text-primary font-mono tracking-widest mb-3"
          >
            ABOUT ME
          </motion.h3>

          <motion.h1
            variants={item}
            className="text-4xl md:text-6xl font-extrabold leading-tight"
          >
            I’m{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Jahid Sheikh
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-gray-400 text-lg leading-relaxed"
          >
            A passionate Full Stack Developer focused on building modern,
            high-performance, and visually stunning web applications.
            I love turning ideas into real digital experiences with clean
            code and creative design.
          </motion.p>

          {/* STATS */}
          <motion.div
            variants={item}
            className="mt-10 flex gap-10"
          >
            {[
              { value: "1+", label: "Years Experience" },
              { value: "10+", label: "Projects" },
              { value: "100%", label: "Dedication" },
            ].map((item, i) => (
              <div key={i}>
                <h2 className="text-3xl font-bold text-primary">
                  {item.value}
                </h2>
                <p className="text-sm opacity-70">{item.label}</p>
              </div>
            ))}
          </motion.div>

          {/* BUTTONS */}
          <motion.div
            variants={item}
            className="mt-12 flex gap-6 flex-wrap"
          >
            <button
              className="btn btn-primary px-8 rounded-xl
              hover:scale-110 hover:-translate-y-1
              transition-all duration-300
              shadow-[0_15px_40px_rgba(0,0,0,0.35)]"
            >
              Download CV
            </button>

            <Link
            to = '/about'
              className="btn btn-outline btn-primary px-8 rounded-xl
              hover:scale-110 hover:-translate-y-1
              transition-all duration-300"
            >
              More Details
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Page;
