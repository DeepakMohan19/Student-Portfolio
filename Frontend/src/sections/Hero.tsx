"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";
import Link from "next/link";
import Image from "next/image";
import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-blue/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-purple/10 rounded-full blur-[120px] animate-pulse delay-700" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-brand-blue text-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
              </span>
              Available for new opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-8xl font-black font-display leading-[1] mb-8 tracking-tighter text-left text-slate-900"
            >
              Hi, I&apos;m <br />
              <span className="text-amber-600">Deepak Mohan</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <p className="text-lg md:text-2xl text-slate-600 leading-relaxed mb-12 max-w-xl font-medium text-left">
                <span className="text-amber-600 font-black uppercase tracking-widest text-sm block mb-4">
                  Full Stack Developer
                </span>
                I specialize in building
                <span className="text-slate-900 font-bold">
                  {" "}
                  premium digital architecture
                </span>{" "}
                and
                <span className="text-slate-900 font-bold">
                  {" "}
                  creative frontend engineering
                </span>
                .
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-6"
            >
              <Link
                href="/projects"
                className="group relative flex items-center gap-3 bg-amber-500 text-amber-950 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all shadow-2xl shadow-amber-500/20"
              >
                Explore My Work
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>

              <Link
                href="/contact"
                className="group flex items-center gap-3 bg-white/50 backdrop-blur-md border border-amber-200 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:border-amber-400 transition-all text-slate-900"
              >
                Get in Touch
                <Mail
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 flex items-center gap-6"
            >
              {socials
                .filter((s) => ["GitHub", "LinkedIn"].includes(s.name))
                .map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "p-4 rounded-2xl transition-all shadow-sm hover:shadow-xl hover:scale-110 border border-transparent",
                      social.name === "GitHub" &&
                        "bg-slate-100 hover:bg-[#181717] hover:border-[#181717]",
                      social.name === "LinkedIn" &&
                        "bg-blue-50 hover:bg-[#0077b5] hover:border-[#0077b5]",
                    )}
                  >
                    {social.name === "GitHub" ? (
                      <Github
                        size={28}
                        brand
                        className="group-hover:text-white transition-colors"
                      />
                    ) : (
                      <Linkedin
                        size={28}
                        brand
                        className="group-hover:text-white transition-colors"
                      />
                    )}
                  </a>
                ))}
            </motion.div>
          </motion.div>

          {/* Right Side: Photo/Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px]">
              {/* Premium Glow & Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/30 via-yellow-400/20 to-transparent rounded-full blur-[80px] animate-pulse" />
              <div className="absolute -inset-10 border border-amber-500/10 rounded-full animate-[spin_30s_linear_infinite]" />
              <div className="absolute -inset-16 border border-amber-500/5 rounded-full animate-[spin_40s_linear_infinite_reverse]" />

              <div className="relative w-full h-full rounded-[3rem] overflow-hidden p-3 bg-gradient-to-br from-amber-200/50 via-amber-950/20 to-amber-200/50 shadow-2xl">
                <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden bg-[#2d1b0d]">
                  <Image
                    src="/profile.jpg"
                    alt="Deepak Mohan"
                    fill
                    className="object-cover object-top hover:scale-105 transition-transform duration-1000 ease-out"
                    priority
                  />
                  {/* Subtle overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2d1b0d]/80 via-transparent to-transparent opacity-60" />
                </div>
              </div>

              {/* Decorative Amber Accents */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-amber-500 rounded-full blur-2xl opacity-40 animate-pulse" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-yellow-500 rounded-full blur-2xl opacity-40 animate-pulse delay-1000" />

              {/* Floating tech cards/icons */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute -top-8 right-8 glass-card px-6 py-3 rounded-2xl border border-amber-500/20 shadow-xl hidden md:block bg-white/90"
              >
                <div className="text-sm font-black text-amber-600 uppercase tracking-widest">
                  Full Stack
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute top-1/2 -left-12 glass-card px-6 py-3 rounded-2xl border border-amber-500/20 shadow-xl hidden md:block bg-white/90"
              >
                <div className="text-sm font-black text-amber-600 uppercase tracking-widest">
                  UI/UX
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      ></motion.div>
    </section>
  );
}
