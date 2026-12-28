"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ProjectCard from "@/components/projectCard";
import { featuredProjects } from "@/data/projects";

function Projects() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      id="project"
      className="py-14 bg-white text-gray-800"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-[#0148b9] text-center root">
          My Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((proj) => (
            <ProjectCard
              key={proj.title}
              title={proj.title}
              description={proj.description}
              image={proj.image}
              tech={proj.tech}
              projectLink={proj.projectLink}
              codeLink={proj.codeLink}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/moreProject"
            className="bg-[#0148b9] text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-white hover:text-[#0148b9] transition-all duration-300 text-center"
          >
            View More Projects
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default Projects;
