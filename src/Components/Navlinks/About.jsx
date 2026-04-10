import React from "react";
import { motion } from "framer-motion";
import img from "../../assets/Jahid2.png";

const experiences = [
  {
    role: "Customer Service Officer",
    company: "Genex Infosys Limited",
    duration: "Jan 2024 – July 2024",
    description:
      "Handled customer inquiries through calls and digital channels, resolved issues efficiently, maintained customer records, and ensured high service quality while meeting performance and communication targets."
  },
  {
    role: "Data Entry Operator",
    company: "Travel Agency",
    duration: "Jun 2022 – Dec 2022",
    description:
      "Performed accurate data entry, verification, and database maintenance. Ensured data consistency, followed confidentiality guidelines, and supported team operations with timely and organized data management."
  }
];

const academics = [
  {
    degree: "BSc in Computer Science & Engineering",
    institute: "shanto mariam university of creative technology",
    year: "2024 – Present"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institute: "Tejgaon college",
    year: "2020 – 2022"
  }
];

const float3D = {
  animate: {
    y: [0, -12, 0],
    rotateY: [0, 6, 0],
    rotateX: [0, -4, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

const hover3D = {
  whileHover: {
    rotateY: 14,
    rotateX: -12,
    scale: 1.05
  }
};

const card3D = {
  whileHover: {
    rotateY: 12,
    rotateX: -10,
    scale: 1.05
  }
};

const About = () => {
  return (
    <section className="relative py-28 bg-[#f9fafb] overflow-hidden">

      {/* WHITE SHEEN BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] bg-white blur-[140px] opacity-70 -top-48 -left-48" />
        <div className="absolute w-[500px] h-[500px] bg-primary/10 blur-[160px] opacity-80 -bottom-48 -right-48" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h3 className="text-primary font-mono tracking-widest mb-3">
            ABOUT ME
          </h3>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Know Me Better
          </h2>
        </motion.div>

        {/* INTRO */}
        <div className="flex flex-col md:flex-row items-center gap-16">

          {/* PHOTO – 3D FLOAT */}
          <motion.div
            variants={float3D}
            animate="animate"
            whileHover={hover3D.whileHover}
            className="relative perspective-[1200px]"
          >
            <div className="absolute -inset-8 bg-white blur-2xl opacity-70 rounded-full" />
            <img
              src={img}
              alt="Jahid Sheikh"
              className="relative w-64 h-64 rounded-full object-cover border-4 border-white shadow-[0_30px_80px_rgba(0,0,0,0.15)]"
            />
          </motion.div>

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Hi, I’m <span className="font-semibold text-primary">Jahid Sheikh</span>, 
              a Full Stack Developer passionate about building clean, scalable, 
              and visually stunning web applications.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              I enjoy solving problems, learning modern technologies, and crafting 
              digital experiences that feel smooth and intuitive.
            </p>
          </motion.div>
        </div>

        {/* ACADEMIC */}
        <div className="mt-28">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-14"
          >
            Academic Background
          </motion.h3>

          <div className="grid md:grid-cols-2 gap-8 perspective-[1200px]">
            {academics.map((edu, index) => (
              <motion.div
                key={index}
                whileHover={card3D.whileHover}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/70 backdrop-blur-xl p-6 rounded-2xl
                border border-gray-200 shadow-[0_20px_50px_rgba(0,0,0,0.08)]
                transform-gpu"
              >
                <h4 className="text-xl font-semibold text-gray-900">
                  {edu.degree}
                </h4>
                <p className="text-primary font-medium mt-1">
                  {edu.institute}
                </p>
                <p className="text-gray-500 mt-2">
                  {edu.year}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* EXPERIENCE */}
        <div className="mt-28">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-14"
          >
            Work Experience
          </motion.h3>

          <div className="grid md:grid-cols-2 gap-8 perspective-[1200px]">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                whileHover={card3D.whileHover}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/70 backdrop-blur-xl p-6 rounded-2xl
                border border-gray-200 shadow-[0_20px_50px_rgba(0,0,0,0.08)]
                transform-gpu"
              >
                <h4 className="text-xl font-semibold text-gray-900">
                  {exp.role}
                </h4>
                <p className="text-primary font-medium">
                  {exp.company}
                </p>
                <p className="text-gray-500 mt-2">
                  {exp.duration}
                </p>
                <p className="text-gray-600 mt-4">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
