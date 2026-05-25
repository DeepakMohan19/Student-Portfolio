"use client";

import { usePathname } from "next/navigation";
import { Github, Linkedin, Email } from "@/components/Icons";

const TwitterIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Footer() {
  const pathname = usePathname();
  const isDarkPage = pathname?.startsWith("/projects");

  if (isDarkPage) {
    return (
      <footer className="bg-[#080809] border-t border-zinc-900/80 py-16 mt-auto relative overflow-hidden text-zinc-400">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 pb-12">
            {/* Logo and Description */}
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-2.5 text-2xl font-black font-display tracking-tight text-white">
                <span className="flex items-center justify-center w-8 h-8 rounded bg-[#00e575] text-neutral-950 text-sm font-extrabold">N</span>
                <span>NEXUS</span>
              </div>
              <p className="text-zinc-500 text-sm max-w-sm text-center md:text-left leading-relaxed">
                Building high-performance digital experiences with precision and passion.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/DeepakMohan15"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#00e575] hover:border-[#00e575] transition-all hover:scale-110"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#00e575] hover:border-[#00e575] transition-all hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#00e575] hover:border-[#00e575] transition-all hover:scale-110"
                aria-label="Twitter"
              >
                <TwitterIcon size={20} />
              </a>
              <a
                href="mailto:deepakmohan1510@gmail.com"
                className="w-11 h-11 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#00e575] hover:border-[#00e575] transition-all hover:scale-110"
                aria-label="Email"
              >
                <Email size={20} />
              </a>
            </div>
          </div>

          {/* Thin horizontal line */}
          <div className="h-px bg-zinc-900 w-full mb-8" />

          {/* Bottom Copyright & Terms */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-zinc-600 font-medium">
            <p className="order-2 md:order-1">
              © {new Date().getFullYear()} Nexus Portfolio. All rights reserved.
            </p>
            <div className="flex items-center gap-6 order-1 md:order-2">
              <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
              <a href="https://github.com/DeepakMohan15" target="_blank" rel="noopener noreferrer" className="hover:text-[#00e575] transition-colors flex items-center gap-1">
                Source Code
              </a>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // Original Amber Footer (default)
  return (
    <footer className="bg-[#2d1b0d] py-16 border-t border-amber-900/20 mt-auto relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="text-3xl font-extrabold font-display tracking-tight">
              <span className="text-amber-50">Deepak Mohan</span>
            </div>
            <p className="text-amber-200/50 text-sm max-w-xs text-center md:text-left leading-relaxed">
              Crafting digital experiences with precision and creativity.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex items-center gap-10 text-sm font-medium text-amber-200/70">
              <a
                href="/about"
                className="hover:text-amber-400 transition-all hover:-translate-y-0.5"
              >
                About
              </a>
              <a
                href="/projects"
                className="hover:text-amber-400 transition-all hover:-translate-y-0.5"
              >
                Projects
              </a>
              <a
                href="/contact"
                className="hover:text-amber-400 transition-all hover:-translate-y-0.5"
              >
                Contact
              </a>
            </div>

            <p className="text-amber-500/40 text-[11px] uppercase tracking-widest font-bold">
              © {new Date().getFullYear()} Deepak Mohan • Built with Passion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
