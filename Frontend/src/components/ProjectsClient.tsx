"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { Project } from "@/data/projects";
import { Github } from "@/components/Icons";

interface ProjectsClientProps {
  projects: Project[];
}

const CATEGORIES = ["All", "Web", "AI", "Mobile", "Design"] as const;

export default function ProjectsClient({ projects }: ProjectsClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "All") return true;
    return project.category.toLowerCase() === activeCategory.toLowerCase();
  });

  return (
    <div className="relative flex-grow pt-36 pb-24 overflow-hidden">
      {/* Decorative dark background grid & glows */}
      <div className="absolute inset-0 bg-[#0B0B0C] -z-20" />
      
      {/* Dynamic top gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-[radial-gradient(circle_at_top,rgba(0,229,117,0.06),transparent_60%)] pointer-events-none -z-10 animate-pulse duration-[8s]" />
      
      {/* Cyberpunk grid lines pattern overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none -z-10"
        style={{ maskImage: "radial-gradient(ellipse at top, black 40%, transparent 80%)", WebkitMaskImage: "radial-gradient(ellipse at top, black 40%, transparent 80%)" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-black uppercase tracking-widest mb-6"
          >
            Portfolio
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black font-display tracking-tight text-white mb-6"
          >
            Selected <span className="text-[#00e575]">Works.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-lg md:text-xl leading-relaxed"
          >
            A collection of digital products and experiments focused on performance, aesthetics, and user experience.
          </motion.p>
        </div>

        {/* Categories Filtering Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-16"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className="relative px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                {/* Active Indicator Background Pill */}
                {isActive && (
                  <motion.div
                    layoutId="activeFilterPill"
                    className="absolute inset-0 bg-[#00e575] rounded-full -z-10 shadow-lg shadow-[#00e575]/20"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={isActive ? "text-neutral-950" : "text-zinc-400 hover:text-white"}>
                  {category}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Projects Cards Grid */}
        <motion.div 
          layout 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} idx={idx} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA "Have a project in mind?" Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-32 max-w-5xl mx-auto rounded-3xl border border-emerald-500/20 bg-gradient-to-b from-[#121214] to-[#0b0b0c] p-12 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-[#00e575]/2"
        >
          {/* Subtle inside glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#00e575]/5 rounded-full blur-[100px] pointer-events-none -z-10" />
          
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 relative z-10">
            Have a project in mind?
          </h2>
          <p className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed relative z-10 font-medium">
            I'm currently available for freelance work and collaborations. Let's build something exceptional together.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 relative z-10">
            <a
              href="/contact"
              className="px-8 py-4 bg-[#00e575] hover:bg-[#00c853] text-neutral-950 text-sm font-black uppercase tracking-widest rounded-full transition-all duration-300 shadow-xl shadow-[#00e575]/10 hover:scale-105"
            >
              Start a Conversation
            </a>
            <a
              href="https://github.com/DeepakMohan15"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent border border-zinc-800 hover:border-zinc-500 hover:bg-zinc-900/40 text-white text-sm font-black uppercase tracking-widest rounded-full flex items-center gap-2.5 transition-all duration-300 hover:scale-105"
            >
              View GitHub <Github className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
