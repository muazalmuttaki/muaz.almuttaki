import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Code2, GraduationCap, Rocket } from "lucide-react";
import { GiBrain } from "react-icons/gi";
import { LiaLaptopCodeSolid } from "react-icons/lia";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Learn more about Muaz Al Muttaki — Frontend Web Developer, background, education, and approach to building modern web applications.",
};

export default function AboutDetailsPage() {
  return (
    <main className="pt-28 pb-16 bg-white text-gray-800 min-h-[calc(100vh-200px)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold mb-12 text-[#0148b9] text-center root">
          About Me
        </h1>

        {/* Intro Card */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 sm:p-10 mb-12">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-2xl bg-gray-100 shadow-lg border overflow-hidden shrink-0">
              <Image
                src="/muaz.png"
                alt="Muaz Al Muttaki"
                width={240}
                height={240}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 root">
                Muaz Al Muttaki
              </h2>
              <p className="text-[#0148b9] font-semibold mt-1 mb-4">
                Frontend Web Developer
              </p>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                I am a Frontend Web Developer focused on building clean, fast,
                and responsive web applications. I work with React, Next.js,
                TypeScript, and Tailwind CSS to turn practical ideas into
                reliable and easy-to-use digital experiences.
              </p>
            </div>
          </div>
        </div>

        {/* Education & Background */}
        <section className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-[#0148b9] text-center root">
            Education &amp; Background
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-full bg-[#0148b9] text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 root">
                    Dawra-e-Hadith
                  </h3>
                  <p className="text-sm font-medium text-[#0148b9]">
                    Qawmi Madrasah
                  </p>
                </div>
              </div>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Completed Dawra-e-Hadith from a Qawmi Madrasah. This academic
                foundation helped build strong discipline, analytical reading,
                structured thinking, and patience when tackling complex
                problems.
              </p>
            </div>

            <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-full bg-[#0148b9] text-white flex items-center justify-center shrink-0">
                  <Code2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 root">
                    Web Development
                  </h3>
                  <p className="text-sm font-medium text-[#0148b9]">
                    Hands-on Projects &amp; Continuous Learning
                  </p>
                </div>
              </div>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Building real-world web applications including a bilingual
                Expense Tracker, an online News Portal, the PATHAGAR digital
                library, the Rojnamcha blog platform, and interactive tools
                using Next.js, React, TypeScript, and Tailwind CSS.
              </p>
            </div>
          </div>
        </section>

        {/* Core Focus */}
        <section className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-[#0148b9] text-center root">
            What I Focus On
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <LiaLaptopCodeSolid className="w-8 h-8 text-[#0148b9] mb-3" />
              <h3 className="text-lg font-bold text-gray-900 mb-2 root">
                Modern UI Development
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Creating mobile-responsive, accessible, and clean interfaces
                with reusable components and consistent visual hierarchy.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <GiBrain className="w-7 h-7 text-[#0148b9] mb-3" />
              <h3 className="text-lg font-bold text-gray-900 mb-2 root">
                Effective Problem Solving
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Debugging carefully, structuring code cleanly, and building
                practical solutions focused on real user workflows.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <Rocket className="w-6 h-6 text-[#0148b9] mb-3" />
              <h3 className="text-lg font-bold text-gray-900 mb-2 root">
                Continuous Skill Growth
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Regularly improving across modern frameworks, CMS integrations,
                APIs, version control, and web performance optimization.
              </p>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            href="/#project"
            className="bg-[#0148b9] text-white font-semibold px-8 py-3 rounded-lg shadow-lg border border-[#0148b9] hover:bg-white hover:text-[#0148b9] transition-all duration-300 text-center w-full sm:w-auto"
          >
            View Projects
          </Link>
          <Link
            href="/#about"
            className="bg-white text-[#0148b9] font-semibold px-8 py-3 rounded-lg shadow-sm border border-[#0148b9] hover:bg-[#0148b9] hover:text-white transition-all duration-300 text-center w-full sm:w-auto"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
