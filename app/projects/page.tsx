"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useDarkMode } from "@/app/components/hooks/useDarkMode";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  year: string;
  live?: string;
  github?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "KoloCircle",
    description:
      "A full-stack digital savings platform with group contributions, secure wallets, and Paystack integration.",
    image: "/assets/api.jpg",
    tags: ["Python", "Flask", "MySQL", "SQLAlchemy", "Paystack"],
    year: "2026",
    github: "https://github.com/sharoncodes1/KoloCircle",
    live: "https://kolocircle.onrender.com/",
    featured: true,
  },
  {
    id: 2,
    title: "SellerHQ",
    description:
      "A marketplace experience with secure authentication, CRUD flows, and a MySQL-backed admin dashboard.",
    image: "/assets/3d.jpg",
    tags: ["Python", "Flask", "MySQL", "Authentication", "CRUD"],
    year: "2026",
    github: "https://github.com/sharoncodes1/sell",
    featured: true,
  },
  {
    id: 3,
    title: "MyBlog",
    description:
      "A blogging platform with session management, content editing, and Flask-powered persistence.",
    image: "/assets/markup.jpg",
    tags: ["Python", "Flask", "MySQL", "SQLAlchemy", "Sessions"],
    year: "2026",
    github: "https://github.com/sharoncodes1/MyBlog",
    featured: true,
  },
  {
    id: 4,
    title: "Atmosphere For Business",
    description:
      "Contributed to a SaaS analytics dashboard with reusable React components and polished product interactions.",
    image: "/assets/atmosphere.svg",
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
    year: "2025",
    live: "https://www.atmosphere.ng/",
  },
  {
    id: 5,
    title: "BlankSheet LMS",
    description:
      "An educational platform built with React and Next.js focused on responsive layouts and clarity.",
    image: "/assets/bla.svg",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    year: "2025",
    live: "https://www.blanksheet.co/",
  },
  {
    id: 6,
    title: "FarmFind",
    description:"FarmFind is a direct-to-consumer marketplace that lets farmers sell their produce straight to buyers, cutting out middlemen so farmers earn more and consumers get fresher, more affordable food.",
    image: "/assets/farm.jpg",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    year: "2025",
    github: "https://github.com/sharoncodes1/farmfind",
    live: "https://farmfind-7p5h.vercel.app/",
  },
  // {
  //   id: 6,
  //   title: "Techbleat",
  //   description:
  //     "Marketing website and blog platform focused on performance, responsive design, and editorial experience.",
  //   image: "/assets/bleat.svg",
  //   tags: ["Next.js", "React", "TypeScript"],
  //   year: "2024",
  //   live: "https://techbleat.co.uk/",
  // },
  // {
  //   id: 7,
  //   title: "MyNaijaMarket",
  //   description:
  //     "E-commerce platform connecting local farmers directly to consumers with inventory management and order tracking.",
  //   image: "/assets/markt.svg",
  //   tags: ["React", "TypeScript", "REST API"],
  //   year: "2023",
  //   live: "#",
  // },
];

export default function ProjectPage() {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const bg = darkMode
    ? "bg-zinc-950 text-zinc-100"
    : "bg-[#f0efed] text-zinc-900";
  const muted = darkMode ? "text-zinc-400" : "text-zinc-500";
  const surface = darkMode
    ? "bg-zinc-900/90 border-zinc-800"
    : "bg-white/80 border-zinc-200";
  const border = darkMode ? "border-zinc-800" : "border-zinc-200";
  const soft = darkMode
    ? "bg-zinc-800/80 text-zinc-200"
    : "bg-zinc-100 text-zinc-700";

  return (
    <div className={`min-h-screen transition-colors duration-300 ${bg}`}>
      <div className="mx-auto w-full max-w-3xl px-6 lg:px-8">
        <Header darkMode={darkMode} activePage="projects" />

        <motion.main
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-6 pb-8"
        >
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <div className={`rounded-[28px] border p-6 shadow-sm ${surface}`}>
              <h1 className="text-2xl font-black tracking-tight">
                SHARON IBANGA
              </h1>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                I create premium, recruiter-friendly products across frontend
                experiences and Python-based full-stack solutions.
              </p>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className={`rounded-[24px] border p-5 shadow-sm ${surface}`}>
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                Projects
              </h2>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                A selection of work that blends elegant interfaces with backend
                depth, especially in Python, Flask, and data-driven product
                experiences.
              </p>
            </div>
          </motion.section>

<div className="grid gap-4">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.12 + index * 0.05 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className={`overflow-hidden rounded-[24px] border shadow-sm transition ${surface}`}
              >
                <div
                  className={`relative h-48 overflow-hidden ${project.featured ? "bg-gradient-to-br from-cyan-500/20 via-fuchsia-500/10 to-transparent" : "bg-zinc-100/70 dark:bg-zinc-800/70"}`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                    {project.year}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold">
                        {project.title}
                      </h3>
                      <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                        {project.description}
                      </p>
                    </div>
                    {project.featured && (
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${soft}`}
                      >
                        Full-Stack
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-3 py-1 text-xs ${soft}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap justify-between gap-3">
                    {/* GitHub Button */}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                      >
                        <Github size={16} />
                        GitHub
                      </a>
                    )}
                    {/* Live Demo / View Project Button */}
                    {project.live && project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-sm font-semibold transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
                      >
                        <ArrowUpRight size={16} />
                        View Project
                      </a>
                    )}
                    {project.live === "#" && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-400 dark:border-zinc-700">
                        <ArrowUpRight size={16} />
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <hr className={`border ${border}`} />
          <Footer darkMode={darkMode} onToggle={toggleDarkMode} />
        </motion.main>
      </div>
    </div>
  );
}
