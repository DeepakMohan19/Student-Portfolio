"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Github, Linkedin, Email } from "@/components/Icons";
import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-200/20 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-black font-display mb-8 text-slate-900 tracking-tighter leading-tight">
              Let's build something <br />
              <span className="text-amber-600">Legendary.</span>
            </h2>
            <p className="text-slate-600 text-lg mb-12 leading-relaxed font-medium max-w-lg">
              I'm currently open for new opportunities and collaborations.
              Whether you have a vision to share or just want to discuss the
              future of tech, I'm here.
            </p>

            <div className="grid gap-6">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-6 group p-4 rounded-3xl hover:bg-white/80 transition-all duration-300 border border-transparent hover:border-amber-100 shadow-sm hover:shadow-md"
                >
                  <div
                    className={cn(
                      "w-16 h-16 flex items-center justify-center rounded-2xl transition-all duration-500 shadow-inner",
                      social.name === "GitHub" &&
                        "bg-slate-100 group-hover:bg-[#181717]",
                      social.name === "LinkedIn" &&
                        "bg-blue-50 group-hover:bg-[#0077b5]",
                      social.name === "Email" &&
                        "bg-red-50 group-hover:bg-[#ea4335]",
                    )}
                  >
                    {social.name === "GitHub" && (
                      <Github
                        size={28}
                        brand
                        className="group-hover:text-white transition-colors"
                      />
                    )}
                    {social.name === "LinkedIn" && (
                      <Linkedin
                        size={28}
                        brand
                        className="group-hover:text-white transition-colors"
                      />
                    )}
                    {social.name === "Email" && (
                      <Email
                        size={28}
                        brand
                        className="group-hover:text-white transition-colors"
                      />
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] text-amber-600 font-black uppercase tracking-[0.2em] mb-1">
                      {social.name}
                    </div>
                    <div className="text-lg font-bold text-slate-900 transition-colors">
                      {social.url
                        .replace("mailto:", "")
                        .replace("https://", "")}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative p-1 rounded-[3rem] bg-gradient-to-br from-amber-200/50 via-amber-900/10 to-amber-200/50 shadow-2xl"
          >
            <div className="bg-[#2d1b0d] p-10 md:p-14 rounded-[2.8rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px]" />

              <form
                className="space-y-8 relative z-10"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-amber-500/60 ml-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="Deepak"
                      className="w-full bg-amber-950/40 border border-amber-900/30 rounded-2xl px-8 py-5 text-amber-50 placeholder:text-amber-900/50 focus:outline-none focus:border-amber-500 transition-all duration-300 shadow-inner"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-amber-500/60 ml-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="deepak@example.com"
                      className="w-full bg-amber-950/40 border border-amber-900/30 rounded-2xl px-8 py-5 text-amber-50 placeholder:text-amber-900/50 focus:outline-none focus:border-amber-500 transition-all duration-300 shadow-inner"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-amber-500/60 ml-2">
                    Project Brief
                  </label>
                  <textarea
                    placeholder="Describe your vision..."
                    rows={4}
                    className="w-full bg-amber-950/40 border border-amber-900/30 rounded-2xl px-8 py-5 text-amber-50 placeholder:text-amber-900/50 focus:outline-none focus:border-amber-500 transition-all duration-300 resize-none shadow-inner"
                  />
                </div>
                <button className="w-full bg-amber-500 py-6 rounded-2xl font-black uppercase tracking-widest text-sm text-amber-950 flex items-center justify-center gap-4 hover:bg-amber-400 transition-all duration-300 group shadow-xl shadow-amber-500/10 active:scale-95">
                  Send Message
                  <Send
                    size={20}
                    className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500"
                  />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
