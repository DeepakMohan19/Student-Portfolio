"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
  { name: "Resume", href: "/resume" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDarkPage = pathname.startsWith("/projects");

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "pointer-events-auto flex items-center justify-between gap-8 px-8 py-3 rounded-full transition-all duration-500 border shadow-2xl",
          isDarkPage
            ? (isScrolled 
                ? "bg-[#0b0b0c]/90 backdrop-blur-2xl border-zinc-800/80 shadow-black/50" 
                : "bg-[#0b0b0c]/50 backdrop-blur-xl border-zinc-800/40 shadow-black/20")
            : (isScrolled 
                ? "bg-[#2d1b0d]/95 backdrop-blur-2xl border-amber-900/30 shadow-amber-900/10" 
                : "bg-white/70 backdrop-blur-xl border-amber-100 shadow-amber-200/20")
        )}
      >
      
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center relative h-10 gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            
            return (
              <Link 
                key={link.name} 
                href={link.href}
                onMouseEnter={() => setHoveredLink(link.name)}
                onMouseLeave={() => setHoveredLink(null)}
                className="relative px-5 py-2.5"
              >
                {/* Active/Hover Background Pill */}
                {(isActive || hoveredLink === link.name) && (
                  <motion.div
                    layoutId="navPill"
                    className={cn(
                      "absolute inset-0 rounded-full -z-10",
                      isActive 
                        ? (isDarkPage 
                            ? "bg-[#00e575] shadow-lg shadow-[#00e575]/20" 
                            : "bg-amber-500 shadow-lg shadow-amber-500/20")
                        : (isDarkPage 
                            ? "bg-[#00e575]/10" 
                            : (isScrolled ? "bg-amber-500/10" : "bg-amber-500/5"))
                    )}
                    initial={false}
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                
                <span className={cn(
                  "text-sm font-bold transition-all duration-300 tracking-wide",
                  isActive 
                    ? (isDarkPage ? "text-neutral-950" : "text-amber-950")
                    : isDarkPage 
                      ? "text-zinc-400 hover:text-[#00e575]" 
                      : (isScrolled ? "text-amber-200 hover:text-amber-400" : "text-slate-700 hover:text-amber-600")
                )}>
                  {link.name}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "p-2.5 rounded-xl transition-all duration-300",
              isDarkPage
                ? "text-zinc-400 hover:text-[#00e575] hover:bg-zinc-800/50"
                : (isScrolled ? "text-amber-200 hover:bg-amber-500/10" : "text-slate-700 hover:bg-amber-500/5")
            )}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className={cn(
                "absolute top-full left-0 right-0 mt-6 p-4 backdrop-blur-3xl border rounded-[2.5rem] shadow-2xl md:hidden",
                isDarkPage
                  ? "bg-[#0b0b0c]/95 border-zinc-800/80 shadow-black/80"
                  : (isScrolled ? "bg-white border-amber-900/50" : "bg-white/95 border-amber-100")
              )}
            >
              <div className="flex flex-col gap-3 p-2">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link 
                      key={link.name} 
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "px-8 py-4 rounded-2xl transition-all font-black uppercase tracking-widest text-sm",
                        isActive 
                          ? (isDarkPage 
                              ? "bg-[#00e575] text-neutral-950 shadow-xl shadow-[#00e575]/20" 
                              : "bg-amber-500 text-amber-950 shadow-xl shadow-amber-500/20")
                          : (isDarkPage 
                              ? "text-zinc-400 hover:bg-zinc-800/50 hover:text-[#00e575]" 
                              : (isScrolled ? "text-amber-100 hover:bg-amber-500/10" : "text-slate-700 hover:bg-amber-500/5"))
                      )}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
  