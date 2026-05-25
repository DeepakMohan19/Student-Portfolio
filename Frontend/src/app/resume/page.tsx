"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Background from "@/components/Background";
import { motion } from "framer-motion";
import { FileText, Download, ExternalLink } from "lucide-react";

export default function ResumePage() {
  return (
    <main className="relative min-h-screen flex flex-col bg-amber-50/20">
      <Background />
      <Navbar />

      <section className="flex-grow pt-40 pb-24 px-6 relative overflow-hidden">
        {/* Decorative background blobs */}
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-amber-200/20 rounded-full blur-[120px] -z-10 translate-x-1/2" />
        <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-yellow-200/20 rounded-full blur-[120px] -z-10 -translate-x-1/2" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-black font-display mb-8 text-slate-900 tracking-tighter">
              Professional <span className="text-amber-600">Resume.</span>
            </h1>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed font-medium">
              A comprehensive record of my technical expertise, academic
              background, and professional journey. Available for viewing or
              downloading in PDF format.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative p-1 rounded-[3rem] bg-gradient-to-br from-amber-200/50 via-amber-900/10 to-amber-200/50 shadow-2xl"
          >
            <div className="bg-[#2d1b0d] p-12 md:p-20 rounded-[2.8rem] relative overflow-hidden group">
              {/* Internal glow */}
              <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] group-hover:bg-amber-500/20 transition-all duration-1000" />
              <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-600/10 rounded-full blur-[100px] group-hover:bg-amber-600/20 transition-all duration-1000" />

              <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 bg-amber-500/10 rounded-[2rem] border border-amber-500/20 flex items-center justify-center mb-8 text-amber-500 shadow-inner group-hover:scale-110 transition-transform duration-500">
                  <FileText
                    size={48}
                    className="drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                  />
                </div>

                <h2 className="text-3xl font-black text-amber-50 mb-2 tracking-tight">
                  Deepak Mohan
                </h2>
                <p className="text-amber-500/60 font-bold uppercase tracking-[0.2em] text-xs mb-10">
                  Software Engineer | Full Stack Developer
                </p>

                <div className="flex flex-col sm:flex-row gap-6 w-full max-w-lg">
                  <a
                    href="/Deepak%20Resume.pdf"
                    download="Deepak_Resume.pdf"
                    className="flex-1 flex items-center justify-center gap-3 bg-amber-500 hover:bg-amber-400 px-8 py-5 rounded-2xl font-black text-amber-950 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-amber-500/20 group/btn"
                  >
                    <Download
                      size={22}
                      className="group-hover:animate-bounce"
                    />
                    Download PDF
                  </a>
                  <a
                    href="/Deepak%20Resume.pdf"
                    target="_blank"
                    className="flex-1 flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 hover:border-amber-500/30 px-8 py-5 rounded-2xl font-black text-amber-50 transition-all duration-300 hover:scale-105 active:scale-95 group/view"
                  >
                    <ExternalLink
                      size={22}
                      className="group-hover:text-amber-400 transition-colors"
                    />
                    View Online
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-12 flex items-center justify-center gap-6">
            <div className="h-px w-12 bg-amber-200" />
            <p className="text-sm font-bold text-amber-600/40 uppercase tracking-widest">
              Last Updated: Dec 2024
            </p>
            <div className="h-px w-12 bg-amber-200" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
