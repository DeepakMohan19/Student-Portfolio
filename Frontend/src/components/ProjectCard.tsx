"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Github } from "@/components/Icons";
import { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  idx?: number;
}

export default function ProjectCard({ project, idx = 0 }: ProjectCardProps) {
  // Category-specific badge styling
  const categoryStyles = {
    Web: "border-emerald-500/20 text-emerald-400 bg-emerald-500/5",
    AI: "border-cyan-500/20 text-cyan-400 bg-cyan-500/5",
    Design: "border-violet-500/20 text-violet-400 bg-violet-500/5",
    Mobile: "border-fuchsia-500/20 text-fuchsia-400 bg-fuchsia-500/5",
  };

  const statusStyles = {
    CODING: "text-emerald-400 border-emerald-500/25 bg-emerald-500/5",
    CONCEPT: "text-amber-400 border-amber-500/25 bg-amber-500/5",
    LIVE: "text-cyan-400 border-cyan-500/25 bg-cyan-500/5",
    BETA: "text-purple-400 border-purple-500/25 bg-purple-500/5",
    PRODUCTION: "text-rose-400 border-rose-500/25 bg-rose-500/5",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.05, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      className="group flex flex-col bg-[#121214] rounded-2xl overflow-hidden border border-zinc-800/80 hover:border-[#00e575]/50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-[#00e575]/5"
    >
      {/* Visual Header / Image Area */}
      <div className="aspect-[16/10] relative overflow-hidden shrink-0 bg-neutral-900 border-b border-zinc-800/60">
        {/* Background Image with fallback gradient */}
        <div 
          className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700 ease-out"
          style={{ backgroundImage: `url('${project.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent opacity-95" />
        
        {/* Glowing overlay indicator */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#00e575]/5 rounded-full blur-[60px] group-hover:bg-[#00e575]/10 transition-colors duration-700" />

        {/* Floating Category Badge */}
        <div className="absolute top-5 left-5 z-30">
          <span className={cn(
            "px-2.5 py-0.5 border text-[9px] font-black uppercase tracking-widest rounded",
            categoryStyles[project.category] || "border-zinc-700 text-zinc-400"
          )}>
            {project.category.toUpperCase()}
          </span>
        </div>

        {/* Action Overlay */}
        <div className="absolute inset-0 bg-[#0b0b0c]/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4 backdrop-blur-xs z-40">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-zinc-900 hover:bg-[#00e575] hover:text-neutral-950 text-white border border-zinc-800 hover:border-transparent rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
            aria-label="GitHub"
            onClick={(e) => e.stopPropagation()}
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-white hover:bg-[#00e575] hover:text-neutral-950 text-neutral-950 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
            aria-label="Live Demo"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink size={20} />
          </a>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-grow relative">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h3 className="text-xl font-bold text-white group-hover:text-[#00e575] transition-colors tracking-tight">
            <Link href={`/projects/${project.slug}`}>
              {project.title}
            </Link>
          </h3>
          
          {/* Status badge with pulsing dot */}
          <span className={cn(
            "flex items-center gap-1.5 text-[9px] font-black tracking-wider border px-2 py-0.5 rounded shrink-0",
            statusStyles[project.status] || "border-zinc-800 text-zinc-500"
          )}>
            <span className="relative flex h-1.5 w-1.5">
              <span className={cn(
                "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
                project.status === "CODING" ? "bg-emerald-400" : "bg-cyan-400"
              )}></span>
              <span className={cn(
                "relative inline-flex rounded-full h-1.5 w-1.5",
                project.status === "CODING" ? "bg-emerald-500" : "bg-cyan-500"
              )}></span>
            </span>
            {project.status}
          </span>
        </div>
        
        <p className="text-zinc-400 text-[14px] mb-6 leading-relaxed line-clamp-3">
          {project.description}
        </p>
        
        {/* Tech tags list */}
        <div className="mt-auto pt-5 border-t border-zinc-800/60 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span 
              key={t} 
              className="px-2.5 py-1 bg-zinc-900/60 border border-zinc-800 text-zinc-400 text-[10px] font-medium tracking-wide rounded-md hover:text-[#00e575] hover:border-[#00e575]/30 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
