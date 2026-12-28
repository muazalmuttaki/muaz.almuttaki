export interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  projectLink?: string; // লাইভ লিংক না থাকলে "" রাখুন
  codeLink?: string;    // কোড প্রাইভেট বা না থাকলে "" রাখুন
}

/* ---------------- হোমপেজের প্রজেক্ট (৬টি) ---------------- */
export const featuredProjects: Project[] = [
  {
    title: "Expense Tracker",
    description:
      "A bilingual (Bengali & English) personal finance web app featuring multi-wallet tracking, monthly budgets, savings goals, debt management, interactive analytics, and PDF reports.",
    image: "/project1.jpeg",
    tech: ["HTML5", "Tailwind CSS", "JavaScript", "Chart.js"],
    projectLink: "https://expense-trackermoaz.vercel.app/",
    codeLink: "https://github.com/muazalmuttaki/expense-tracker.moaz",
  },
  {
    title: "News Portal",
    description:
      "A modern online news platform delivering the latest, accurate, and objective news, field reports, and photo stories from home and abroad.",
    image: "/newsportal.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS"],
    projectLink: "https://protibedon24.vercel.app/",
    codeLink: "https://github.com/muazalmuttaki/protibedon24",
  },
  {
    title: "Library",
    description:
      "PATHAGAR is a modern online library with category filtering, search, and a built-in PDF viewer for easy access to books anytime, anywhere.",
    image: "/project1.jpg",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS"],
    projectLink: "https://onlinelibrary-skm.vercel.app/",
    codeLink: "https://github.com/muazalmuttaki/online-library",
  },
  {
    title: "Rojnamcha",
    description:
      "Rojnamcha is a blog platform for sharing ideas, insights, and stories through engaging and informative articles on a variety of topics.",
    image: "/Image.png",
    tech: ["React", "Tailwind CSS"],
    projectLink: "https://rojnamcha.vercel.app/",
    codeLink: "https://github.com/muazalmuttaki/rojnamcha",
  },
  {
    title: "Digital Tasbih",
    description: "A digital tasbih app built with React and Tailwind CSS.",
    image: "/tasbih.png",
    tech: ["React", "Tailwind CSS"],
    projectLink: "https://dijitaltasbih.vercel.app/",
    codeLink: "https://github.com/muazalmuttaki/dijital.tasbih",
  },
  {
    title: "E-commerce",
    description:
      "Full-stack e-commerce project with Firebase authentication and TypeScript.",
    image: "/project3.jpg",
    tech: ["TypeScript", "Firebase"],
    projectLink: "", // লাইভ হলে এখানে লিংক বসাবেন (আগের /projects/ecommerce ভাঙা ছিল)
    codeLink: "https://github.com/muazalmuttaki?tab=repositories",
  },
];

/* ---------------- /moreProject পেজের প্রজেক্ট ---------------- */
// ভবিষ্যতে নতুন প্রজেক্ট যোগ করতে নিচের নমুনা অংশটি আনকমেন্ট (// সরিয়ে) তথ্য বসিয়ে দিন:
export const moreProjects: Project[] = [
  // {
  //   title: "Project Name",
  //   description: "Short description about this project.",
  //   image: "/your-image.png", // ছবিটি public/ ফোল্ডারে রাখবেন
  //   tech: ["Next.js", "Tailwind CSS"],
  //   projectLink: "https://your-live-link.vercel.app/",
  //   codeLink: "https://github.com/muazalmuttaki/your-repo",
  // },
];
