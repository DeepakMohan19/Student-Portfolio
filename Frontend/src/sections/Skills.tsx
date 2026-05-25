"use client";

import { motion } from "framer-motion";
import { categorizedSkills } from "@/data/skills";

const getIcon = (name: string) => {
  let url = "";
  switch (name.toLowerCase()) {
    case "html5": url = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"; break;
    case "css3": url = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"; break;
    case "javascript": url = "https://cdn.simpleicons.org/javascript/F7DF1E"; break;
    case "typescript": url = "https://cdn.simpleicons.org/typescript/3178C6"; break;
    case "react": url = "https://cdn.simpleicons.org/react/61DAFB"; break;
    case "next.js": url = "https://cdn.simpleicons.org/nextdotjs/0c4a6e"; break;
    case "tailwind css": url = "https://cdn.simpleicons.org/tailwindcss/06B6D4"; break;
    case "node.js": url = "https://cdn.simpleicons.org/nodedotjs/339933"; break;
    case "git": url = "https://cdn.simpleicons.org/git/F05032"; break;
    case "figma": url = "https://cdn.simpleicons.org/figma/F24E1E"; break;
    case "python": url = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"; break;
    case "java": url = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"; break;
    case "bootstrap": url = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg"; break;
    case "express.js": url = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg"; break;
    case "mongodb": url = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"; break;
    default: url = "https://cdn.simpleicons.org/codefactor/0c4a6e"; break;
  }
  return <img src={url} alt={`${name} logo`} width={40} height={40} className="w-10 h-10 object-contain drop-shadow-sm" />;
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-brand-blue/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-purple/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-6 text-gradient inline-block">
            Tools That Shape My Work
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto text-lg leading-relaxed">
            A practical overview of the tools and technologies I rely on while learning, 
            building, and improving. Focused on consistency, usability, and real-world application.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-16">
          {categorizedSkills.map((categoryGroup, categoryIdx) => (
            <motion.div 
              key={categoryGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIdx * 0.1, duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <h3 className="text-2xl font-bold text-foreground">
                  {categoryGroup.category}
                </h3>
                <div className="h-px bg-gradient-to-r from-brand-blue/50 to-transparent flex-1"></div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {categoryGroup.items.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (categoryIdx * 0.1) + (idx * 0.05), duration: 0.4 }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="glass px-6 py-8 rounded-2xl flex flex-col items-center justify-center gap-4 group hover-glow transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10 transition-transform group-hover:scale-110 group-hover:rotate-3 duration-300">
                      {getIcon(skill.name)}
                    </div>
                    <span className="font-semibold text-foreground/90 group-hover:text-brand-blue transition-colors duration-300 relative z-10 text-center">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
