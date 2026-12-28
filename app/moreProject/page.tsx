import type { Metadata } from "next";
import Link from "next/link";
import ProjectCard from "@/components/projectCard";
import { moreProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "More Projects",
};

export default function MoreProjectsPage() {
  return (
    <main className="pt-28 pb-16 bg-white text-gray-800 min-h-[calc(100vh-200px)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <h1 className="text-3xl sm:text-4xl font-bold mb-12 text-[#0148b9] text-center root">
          More Projects
        </h1>

        {moreProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {moreProjects.map((proj) => (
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
        ) : (
          <div className="max-w-lg mx-auto bg-white border border-gray-200 rounded-lg shadow-md p-8 text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2 root">
              Coming Soon
            </h2>
            <p className="text-gray-600 text-sm mb-6">
              More projects will be added here soon. In the meantime, feel free
              to explore my featured work on the home page.
            </p>
            <Link
              href="/#project"
              className="inline-block bg-[#0148b9] text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-white hover:text-[#0148b9] transition-all duration-300 text-center"
            >
              Back to Home
            </Link>
          </div>
        )}

        {moreProjects.length > 0 && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/#project"
              className="bg-[#0148b9] text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-white hover:text-[#0148b9] transition-all duration-300 text-center"
            >
              Back to Home
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
