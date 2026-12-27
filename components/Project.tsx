"use client";


// Projects.tsx
import { motion } from "framer-motion";
import ProjectCard from "@/components/projectCard"; // নিশ্চিত হও path ঠিক আছে
import Link from "next/link";

function Projects() {
  const projectList = [

    {
      title: "Expense Tracker",
      description: "A bilingual personal finance web app with multi-wallet tracking, budgets, analytics, and PDF reports.",
      image: "/project1.jpeg",
     tech: ["HTML5", "Tailwind CSS", "JavaScript", "Chart.js"],
      projectLink: "https://expense-trackermoaz.vercel.app/",
      codeLink: "https://github.com/muazalmuttaki/expense-tracker.moaz",
    },

    {
      title: "News Portal",
      description: "A modern online news platform delivering the latest, accurate, and objective news, field reports, and photo stories from home and abroad.",
      image: "/newsportal.png",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS"],
      projectLink: "https://protibedon24.vercel.app/",
      codeLink: "https://github.com/muazalmuttaki/protibedon24",
    },
    {
      title: "Library",
      description: "Digital Library is a modern online library that provides easy access to books, resources, and knowledge anytime, anywhere.",
      image: "/project1.jpg",
      tech: ["React", "Tailwind CSS"],
      projectLink: "https://onlinelibrary-skm.vercel.app/",
      codeLink: "https://github.com/muazalmuttaki/online-library",
    },
    {
      title: "Rojnamcha",
      description: "Blog is a platform for sharing ideas, insights, and stories through engaging and informative articles on a variety of topics.",
      image: "/Image.png",
      tech: ["React", "Tailwind CSS"],
      projectLink: "https://rojnamcha.vercel.app/",
      codeLink: "https://github.com/muazalmuttaki/rojnamcha",
    },
    {
      title: "Dijital Tasbih",
      description: "A digital tasbih app built with React and Tailwind CSS.",
      image: "/tasbih.png",
      tech: ["react", "Tailwind CSS"],
      projectLink: "https://dijitaltasbih.vercel.app/",
      codeLink: "https://github.com/muazalmuttaki/dijital.tasbih",
    },
    {
      title: "E-commerce",
      description: "Full-stack e-commerce project with Firebase authentication and TypeScript.",
      image: "/project3.jpg",
      tech: ["TypeScript", "Firebase"],
      projectLink: "/projects/ecommerce",
      codeLink: "https://github.com/muazalmuttaki?tab=repositories",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      id="project"
      className="py-14 bg-white text-gray-800"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <h3 className="text-3xl sm:text-4xl font-bold mb-12 text-[#0148b9] text-center root">
          My Projects
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((proj, idx) => (
            <ProjectCard
              key={idx}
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