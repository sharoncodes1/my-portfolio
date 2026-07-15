"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Database,
  Github,
  Layers3,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Newsletter from "./components/Newsletter";
import { useDarkMode } from "@/app/components/hooks/useDarkMode";

const selectedProjects = [
  {
    year: "2026",
    name: "KoloCircle",
    stack: "Python · Flask · MySQL · Paystack",
  },
  { year: "2025", name: "Blanksheet", stack: "Next.js · Tailwind · Frontend" },
  {
    year: "2024",
    name: "Atmosphere.ng",
    stack: "Next.js · Tailwind · Frontend",
  },
];

const articles = [
  {
    title: "AI in Front-End Development: What’s Changing in 2026",
    date: "Apr 4, 2026",
  },
  { title: "Creating a High-Performance LMS", date: "Mar 28, 2026" },
  {
    title: "From Static to Smart: How AI is Transforming Websites",
    date: "Nov 4, 2025",
  },
  {
    title:
      "Keeping Up as a Mid-Level Front-End Dev in a Rapidly Changing Tech World",
    date: "Sep 27, 2025",
  },
];

const backendFocus = [
  {
    title: "Python & Flask",
    description:
      "I build reliable backend services and API-driven experiences with clean architecture.",
  },
  {
    title: "REST APIs",
    description:
      "From authentication flows to CRUD systems, I design interfaces that are secure and scalable.",
  },
  {
    title: "SQLAlchemy & MySQL",
    description:
      "I shape data models and database logic for products that need to grow with their users.",
  },
  {
    title: "Authentication & Payments",
    description:
      "I have implemented auth, session handling, and Paystack-powered transactions in production-style applications.",
  },
];

const skillsGroups = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    items: [
      "Python",
      "Flask",
      "REST APIs",
      "Authentication",
      "Session Management",
    ],
  },
  {
    title: "Database",
    items: ["MySQL", "SQLAlchemy", "Database Design", "CRUD Applications"],
  },
  { title: "Tools", items: ["Git", "Figma", "Vercel", "Postman", "VS Code"] },
];

const featuredFlaskProjects = [
  {
    title: "KoloCircle",
    summary:
      "A digital savings platform with group contributions, secure wallets, and Paystack integration.",
    tags: ["Python", "Flask", "MySQL", "SQLAlchemy", "Paystack"],
    link: "https://github.com/sharoncodes1/KoloCircle",
  },
  {
    title: "SellerHQ",
    summary:
      "A marketplace experience with authentication, product management, and admin workflows.",
    tags: ["Python", "Flask", "MySQL", "CRUD", "Auth"],
    link: "https://github.com/sharoncodes1/Sellerhq",
  },
  {
    title: "MyBlog",
    summary:
      "A full-stack blogging app with session management, content editing, and MySQL-backed persistence.",
    tags: ["Python", "Flask", "MySQL", "SQLAlchemy", "Sessions"],
    link: "https://github.com/sharoncodes1/MyBlog",
  },
];

export default function HomePage() {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const bg = darkMode
    ? "bg-zinc-950 text-zinc-100"
    : "bg-[#f0efed] text-zinc-900";
  const muted = darkMode ? "text-zinc-400" : "text-zinc-500";
  const surface = darkMode
    ? "bg-zinc-900/90 border-zinc-800"
    : "bg-white/80 border-zinc-200";
  const soft = darkMode
    ? "bg-zinc-800/80 text-zinc-200"
    : "bg-zinc-100 text-zinc-700";
  const border = darkMode ? "border-zinc-800" : "border-zinc-200";
  const glow = darkMode
    ? "from-cyan-500/10 via-fuchsia-500/10 to-transparent"
    : "from-cyan-500/10 via-fuchsia-500/10 to-transparent";

  return (
    <div className={`min-h-screen transition-colors duration-300 ${bg}`}>
      <div className="mx-auto flex w-full max-w-3xl flex-col px-6 lg:px-8">
        <Header darkMode={darkMode} activePage="home" />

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
            <div
              className={`overflow-hidden rounded-[28px] border bg-gradient-to-br ${glow} p-6 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.45)] sm:p-8 ${surface}`}
            >
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${soft}`}
              >
                <Code2 size={14} /> Full-Stack Developer
              </span>
              <h1 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                SHARON IBANGA
              </h1>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                Frontend & Python Developer building scalable web applications
                with React, Next.js, TypeScript, Flask, and MySQL.
              </p>
              <p className={`mt-3 text-sm leading-relaxed ${muted}`}>
                I design polished interfaces and ship backend systems that feel
                premium, reliable, and recruiter-ready—from modern frontends to
                REST APIs and database-driven products.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:translate-y-[-1px] hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  Learn more <ArrowRight size={16} />
                </Link>
                <Link
                  href="/projects"
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition hover:translate-y-[-1px] ${border} ${darkMode ? "bg-zinc-800/80 hover:bg-zinc-700" : "bg-white/70 hover:bg-zinc-100"}`}
                >
                  Explore projects <ExternalLink size={15} />
                </Link>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className={`rounded-[24px] border p-5 shadow-sm ${surface}`}>
              <div className="mb-4 flex items-center gap-2">
                <Layers3 size={16} className="text-cyan-500" />
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Backend / Full-Stack
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {backendFocus.map((item) => (
                  <div
                    key={item.title}
                    className={`rounded-2xl border p-4 ${border} ${darkMode ? "bg-zinc-800/70" : "bg-zinc-50"}`}
                  >
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className={`mt-1 text-sm leading-relaxed ${muted}`}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className={`rounded-[24px] border p-5 shadow-sm ${surface}`}>
              <div className="mb-4 flex items-center gap-2">
                <Sparkles size={16} className="text-fuchsia-500" />
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Skills
                </h2>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {skillsGroups.map((group) => (
                  <div
                    key={group.title}
                    className={`rounded-2xl border p-4 ${border} ${darkMode ? "bg-zinc-800/70" : "bg-zinc-50"}`}
                  >
                    <h3 className="text-sm font-semibold">{group.title}</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className={`rounded-full px-3 py-1 text-xs font-medium ${soft}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                Featured Flask Projects
              </h2>
              <Link
                href="/projects"
                className={`text-sm font-medium ${muted} hover:text-current`}
              >
                View all
              </Link>
            </div>
            <div className="grid gap-4">
              {featuredFlaskProjects.map((project, index) => (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.2 + index * 0.08 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className={`rounded-[24px] border p-5 shadow-sm transition ${surface}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold">
                        {project.title}
                      </h3>
                      <p className={`mt-1 text-sm leading-relaxed ${muted}`}>
                        {project.summary}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${soft}`}
                    >
                      Flask Stack
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-3 py-1 text-xs ${soft}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      <Github size={15} /> GitHub
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mb-6"
          >
            <div className={`rounded-[24px] border p-5 shadow-sm ${surface}`}>
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                Selected Project
              </h2>
              <div className="mt-4 space-y-2">
                {selectedProjects.map((project) => (
                  <div
                    key={project.name}
                    className={`flex items-center justify-between rounded-2xl border-b px-2 py-3 last:border-b-0 ${border} ${darkMode ? "hover:bg-zinc-800/60" : "hover:bg-zinc-50"}`}
                  >
                    <div>
                      <p className="text-sm font-semibold">{project.name}</p>
                      <p className={`text-xs ${muted}`}>{project.stack}</p>
                    </div>
                    <span className={`text-xs font-medium ${muted}`}>
                      {project.year}
                    </span>
                  </div>
                ))}
              </div>
              <Link
                href="/projects"
                className={`mt-4 inline-flex items-center gap-1 text-sm font-medium ${muted} hover:text-current`}
              >
                View all projects{" "}
                <Image
                  src="/assets/leftarrow.svg"
                  alt="arrow"
                  width={12}
                  height={12}
                  className="rotate-180"
                />
              </Link>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className={`rounded-[24px] border p-5 shadow-sm ${surface}`}>
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                Latest Articles
              </h2>
              <div className="mt-4 space-y-2">
                {articles.map((article) => (
                  <div
                    key={article.title}
                    className={`flex items-start justify-between gap-3 rounded-2xl border-b px-2 py-3 last:border-b-0 ${border} ${darkMode ? "hover:bg-zinc-800/60" : "hover:bg-zinc-50"}`}
                  >
                    <span className="text-sm font-medium leading-snug">
                      {article.title}
                    </span>
                    <span
                      className={`text-xs whitespace-nowrap pt-0.5 ${muted}`}
                    >
                      {article.date}
                    </span>
                  </div>
                ))}
              </div>
              <Link
                href="/blog"
                className={`mt-4 inline-flex items-center gap-1 text-sm font-medium ${muted} hover:text-current`}
              >
                Read all posts{" "}
                <Image
                  src="/assets/leftarrow.svg"
                  alt="arrow"
                  width={12}
                  height={12}
                  className="rotate-180"
                />
              </Link>
            </div>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <hr className={`my-6 border ${border}`} />
            <Newsletter darkMode={darkMode} />
            <hr className={`my-6 border ${border}`} />
            <Footer darkMode={darkMode} onToggle={toggleDarkMode} />
          </motion.div>
        </motion.main>
      </div>
    </div>
  );
}
