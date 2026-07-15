"use client";

import { motion } from "framer-motion";
import { ArrowRight, Database, Layers3, Sparkles } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useDarkMode } from "@/app/components/hooks/useDarkMode";

const stack = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Python",
  "Flask",
  "MySQL",
  "SQLAlchemy",
  "Figma",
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
  { title: "Tools", items: ["Git", "Vercel", "Postman", "Figma", "VS Code"] },
];

const experience = [
  {
    company: "Blanksheet",
    period: "January 2025 – Current",
    role: "Full-Stack Developer",
    details:
      "Building polished product experiences with React, Next.js, TypeScript and Python-backed services for scalable SaaS workflows.",
  },
  {
    company: "Wave5Wireless",
    period: "January 2024 – December 2024",
    role: "Frontend Engineer",
    details:
      "Shipped modern interfaces, improved product usability, and collaborated closely on integration-ready frontend architecture.",
  },
  {
    company: "Univelcity",
    period: "January 2024 – December 2024",
    role: "Frontend Engineer Intern",
    details:
      "Strengthened my foundation in responsive UI development, component systems, and team-based delivery.",
  },
];

const testimonials = [
  {
    text: "She has a strong eye for clean, intuitive design and builds responsive, well-structured interfaces. She is collaborative, reliable, and focused on creating smooth user experiences.",
    author: "Nicholas, co-founder Blanksheet",
  },
  {
    text: "Working with Sharon was a pleasure. She delivered polished components on time and communicated clearly throughout. Her attention to detail and TypeScript knowledge stood out.",
    author: "John, CTO AtmosphereHQ",
  },
  {
    text: "Sharon brought both technical skill and product thinking to the project. She took ownership of the frontend and shipped features we were proud to show clients.",
    author: "Amara, Product Lead Techbleat",
  },
];

export default function AboutPage() {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const bg = darkMode ? "bg-zinc-950" : "bg-[#f0efed]";
  const text = darkMode ? "text-zinc-100" : "text-black";
  const muted = darkMode ? "text-zinc-400" : "text-zinc-500";
  const surface = darkMode
    ? "bg-zinc-900/90 border-zinc-800"
    : "bg-white/80 border-zinc-200";
  const border = darkMode ? "border-zinc-800" : "border-zinc-200";
  const soft = darkMode
    ? "bg-zinc-800/80 text-zinc-200"
    : "bg-zinc-100 text-zinc-700";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 text-black md:text-lg text-xs ${bg} ${text}`}
    >
      <div className="mx-auto w-full max-w-3xl px-6 lg:px-8">
        <Header darkMode={darkMode} activePage="about" />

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
              <p
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${soft}`}
              >
                <Layers3 size={14} /> Frontend & Python Developer
              </p>
              <h1 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                SHARON IBANGA
              </h1>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                I build polished web apps that balance elegant interfaces with
                scalable backend systems. My work spans React and Next.js on the
                frontend, along with Python, Flask, SQLAlchemy, and MySQL on the
                server side.
              </p>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className={`rounded-[24px] border p-5 ${surface}`}>
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                About Me
              </h2>
              <div
                className={`mt-3 space-y-3 text-sm leading-relaxed ${muted}`}
              >
                <p>
                  I&apos;m Sharon Ibanga, a full-stack developer focused on
                  building fast, scalable, and product-minded digital
                  experiences. I work across modern frontend interfaces and
                  Python-powered backend systems, with a strong preference for
                  clean architecture and thoughtful user experience.
                </p>
                <p>
                  My work includes building accessible interfaces, shipping
                  production-ready features, and creating Flask-based solutions
                  with authentication, session handling, CRUD flows, and
                  database design. I enjoy connecting the design layer with
                  robust business logic in a way that feels effortless for
                  users.
                </p>
                <p>
                  My goal is simple: create experiences that feel premium while
                  standing up to real-world complexity.
                </p>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className={`rounded-[24px] border p-5 ${surface}`}>
              <div className="mb-3 flex items-center gap-2">
                <Database size={16} className="text-cyan-500" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Backend / Full-Stack Focus
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${soft}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className={`rounded-[24px] border p-5 ${surface}`}>
              <div className="mb-3 flex items-center gap-2">
                <Sparkles size={16} className="text-fuchsia-500" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Skills
                </h3>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {skillsGroups.map((group) => (
                  <div
                    key={group.title}
                    className={`rounded-2xl border p-4 ${border} ${darkMode ? "bg-zinc-800/70" : "bg-zinc-50"}`}
                  >
                    <h4 className="text-sm font-semibold">{group.title}</h4>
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
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <div className={`rounded-[24px] border p-5 ${surface}`}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em]">
                Experience
              </h3>
              <div className="mt-4 space-y-3">
                {experience.map((job) => (
                  <div
                    key={job.company}
                    className={`rounded-2xl border p-4 ${border} ${darkMode ? "bg-zinc-800/70" : "bg-zinc-50"}`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold">{job.company}</p>
                        <p className={`mt-1 text-xs ${muted}`}>{job.period}</p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${soft}`}
                      >
                        {job.role}
                      </span>
                    </div>
                    <p className={`mt-3 text-sm leading-relaxed ${muted}`}>
                      {job.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          <div className="flex justify-end">
            <a
              href="/assets/Sharon_Ibanga_CV_2026.pdf"
              download
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${darkMode ? "bg-zinc-700 text-white hover:bg-zinc-600" : "bg-zinc-200 text-zinc-800 hover:bg-zinc-300"}`}
            >
              Download Full CV <ArrowRight size={15} />
            </a>
          </div>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Swiper
              modules={[Autoplay, Pagination]}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop
              className="mb-6"
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={index}>
                  <div
                    className={`rounded-[24px] p-8 ${darkMode ? "bg-zinc-800/90" : "bg-[#E4E4E4]"}`}
                  >
                    <p
                      className={`text-sm leading-[1.75] ${darkMode ? "text-zinc-300" : "text-zinc-700"}`}
                    >
                      “{testimonial.text}”
                    </p>
                    <p className="mt-4 font-semibold">— {testimonial.author}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.section>

          <hr className={`border ${border}`} />
          <Footer darkMode={darkMode} onToggle={toggleDarkMode} />
        </motion.main>
      </div>
    </div>
  );
}
