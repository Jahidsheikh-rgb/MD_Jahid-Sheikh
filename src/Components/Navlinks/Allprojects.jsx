import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const AllProjects = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const username = "Jahidsheikh-rgb";

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}/repos`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch repositories");
        }
        return res.json();
      })
      .then((data) => {
        const publicRepos = data.filter(
          (repo) => !repo.fork && !repo.private
        );
        setRepos(publicRepos);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Something went wrong!");
        setLoading(false);
      });
  }, []);

  return (
    <section className="py-28 bg-base-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-primary font-mono tracking-widest mb-2">
            PROJECTS
          </h3>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            My GitHub Projects
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Here are some of my recent projects available on GitHub.
          </p>
        </motion.div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-400 text-lg">
            Loading projects...
          </p>
        )}

        {/* Error */}
        {error && (
          <p className="text-center text-red-500 text-lg">
            {error}
          </p>
        )}

        {/* Projects Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {repos.map((repo, index) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-base-100/60 backdrop-blur-xl rounded-2xl p-6 h-full border border-white/10 shadow-lg flex flex-col">
                  
                  {/* Project Name */}
                  <h3 className="text-xl font-bold mb-2">
                    {repo.name}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 flex-grow mb-4">
                    {repo.description || "No description provided."}
                  </p>

                  {/* Buttons */}
                  <div className="flex gap-4 mt-auto">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-primary flex-1 gap-2"
                    >
                      <FaGithub />
                      GitHub
                    </a>

                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary flex-1 gap-2"
                      >
                        <FaExternalLinkAlt />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AllProjects;
