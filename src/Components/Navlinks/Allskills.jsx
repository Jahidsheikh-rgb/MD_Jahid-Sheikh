import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt,
  FaChartBar, FaLanguage, FaBrain
} from "react-icons/fa";
import {
  SiTailwindcss, SiMongodb, SiExpress, SiC, SiCplusplus, SiPython, SiScikitlearn
} from "react-icons/si";

// Technical skills
const skills = [
  { name: "HTML5", icon: <FaHtml5 />, level: "Advanced", details: "Used in every web project." },
  { name: "CSS3", icon: <FaCss3Alt />, level: "Advanced", details: "Flexbox, Grid, Responsive design." },
  { name: "JavaScript", icon: <FaJs />, level: "Advanced", details: "ES6+, DOM manipulation, async/await." },
  { name: "React", icon: <FaReact />, level: "Intermediate", details: "Hooks, Router, Context API, Framer Motion." },
  { name: "Node.js", icon: <FaNodeJs />, level: "Intermediate", details: "API development & server-side logic." },
  { name: "Express.js", icon: <SiExpress />, level: "Intermediate", details: "REST APIs, Middleware." },
  { name: "MongoDB", icon: <SiMongodb />, level: "Intermediate", details: "CRUD, Mongoose schemas." },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, level: "Advanced", details: "Responsive UI and theming." },
  { name: "Git", icon: <FaGitAlt />, level: "Intermediate", details: "Version control & collaboration." },
  { name: "C", icon: <SiC />, level: "Intermediate", details: "Basics & algorithms." },
  { name: "C++", icon: <SiCplusplus />, level: "Intermediate", details: "OOP, STL, DS, problem-solving." },
  { name: "Python", icon: <SiPython />, level: "Intermediate", details: "Scripting & small projects." },
  { name: "Statistics", icon: <FaChartBar />, level: "Intermediate", details: "Probability, Hypothesis testing, Linear Regression." },
  { name: "Machine Learning", icon: <SiScikitlearn />, level: "Intermediate", details: "Supervised/Unsupervised, Scikit-learn, Model Tuning." },
  { name: "NLP", icon: <FaLanguage />, level: "Beginner", details: "Tokenization, Sentiment Analysis, Transformers." },
  { name: "Deep Learning", icon: <FaBrain />, level: "Beginner", details: "Neural Networks, CNNs, RNNs." },
];

// Competitive platforms
const competitivePlatforms = [
  { name: "beecrowd", solved: 90 },
  { name: "CodeChef", solved: 75 },
  { name: "LeetCode", solved: 15 },
  { name: "Codeforces", solved: 50 },
];

// Courses with certificates
const courses = [
  {
    title: "Machine Learning: Python-Based Predictive Analytics",
    platform: "Udemy",
    status: "Completed",
    certificate: "https://udemy-certificate.s3.amazonaws.com/image/UC-8968cfb9-36eb-4d6f-87f9-ae4cefd91ed5.jpg",
  },
  {
    title: "Python Programming Language (Beginner to Advanced)",
    platform: "Udemy",
    status: "Completed",
    certificate: "https://udemy-certificate.s3.amazonaws.com/image/UC-96d9c37a-7e46-4744-802e-8ab9998c3437.jpg",
  },
  {
    title: "Problem Solving with C Programming Language",
    platform: "Udemy",
    status: "Completed",
    certificate: "https://udemy-certificate.s3.amazonaws.com/image/UC-aa4835a4-f36d-4b7e-8c1b-40a6dbb52bc3.jpg",
  },
  {
    title: "Complete Web Development Course",
    platform: "Programming Hero",
    status: "Ongoing",
    certificate: "",
  },
  {
    title: "AI Agent Development Course",
    platform: "Hablu Programmer",
    status: "Ongoing",
    certificate: "",
  },
];

const AllSkills = () => {
  const totalSolved = competitivePlatforms.reduce((acc, curr) => acc + curr.solved, 0);

  return (
    <section className="relative py-28 bg-base-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-primary font-mono tracking-widest mb-2">ALL SKILLS</h3>
          <h2 className="text-4xl md:text-5xl font-extrabold">My Technical & Competitive Skills</h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Detailed view of my programming skills, competitive problem-solving achievements, and completed courses.
          </p>
        </motion.div>

        {/* Technical Skills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-20">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.07 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="bg-base-100/60 backdrop-blur-xl rounded-2xl p-4 text-center border border-white/10 shadow-lg">
                <div className="text-4xl text-primary mb-2">{skill.icon}</div>
                <h4 className="font-semibold text-lg">{skill.name}</h4>
                <p className="text-sm text-gray-400">{skill.level}</p>
                <p className="text-xs text-gray-300 mt-1">{skill.details}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Competitive Programming */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-3xl font-bold text-center mb-4">Competitive Programming</h3>
          <p className="text-center text-gray-400 mb-8 text-lg">
            Total Problems Solved: <span className="font-semibold text-primary">{totalSolved}</span>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {competitivePlatforms.map((platform, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="bg-base-100/60 backdrop-blur-xl rounded-2xl p-6 text-center border border-white/10 shadow-lg"
              >
                <h4 className="text-xl font-semibold mb-2">{platform.name}</h4>
                <p className="text-gray-300">Solved: {platform.solved}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Courses */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center mb-8">Courses / Certificates</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {courses.map((course, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="bg-base-100/60 backdrop-blur-xl rounded-2xl p-4 text-center border border-white/10 shadow-lg"
              >
                <h4 className="text-lg font-semibold mb-2">{course.title}</h4>
                <p className="text-gray-300">{course.platform}</p>
                <p className="text-gray-400 mb-2">{course.status}</p>

                {course.certificate ? (
                  <img
                    src={course.certificate}
                    alt="certificate"
                    className="mx-auto rounded-lg border border-white/20"
                  />
                ) : (
                  <p className="text-sm text-gray-500">No certificate yet</p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AllSkills;
