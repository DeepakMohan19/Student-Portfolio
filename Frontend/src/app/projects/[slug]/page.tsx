import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Github } from "@/components/Icons";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Background from "@/components/Background";
import { projects } from "@/data/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Deepak Mohan - Frontend Developer`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="relative min-h-screen flex flex-col bg-[#0B0B0C] text-white">
      <Navbar />
      
      <div className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Back Navigation */}
          <Link 
            href="/projects" 
            className="inline-flex items-center gap-2 text-slate-400 hover:text-brand-blue mb-12 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Projects
          </Link>

          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6">
              {project.title}
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Links & Tech Stack */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-8 border-y border-white/10 mb-12">
            <div className="flex flex-wrap gap-2 flex-1">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-4 py-2 bg-brand-blue/10 text-brand-blue rounded-full text-sm font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
            
            <div className="flex items-center gap-4 shrink-0">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/5 transition-colors font-medium"
              >
                <Github className="w-5 h-5" />
                Code
              </a>
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient text-white font-medium hover:opacity-90 hover:glow transition-all"
              >
                <ExternalLink size={20} />
                Live Demo
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="aspect-[16/9] w-full rounded-3xl overflow-hidden glass mb-16 relative bg-slate-900 border-white/5 border">
             <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-brand-purple/20" />
             <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30">
               📸 Screenshot Placeholder
             </div>
          </div>

          {/* Content */}
          <div className="prose prose-invert prose-lg max-w-none mb-16">
            <h2 className="text-2xl font-bold font-display text-white mb-6">Overview</h2>
            <p className="text-slate-300 leading-relaxed mb-8">{project.content}</p>
            
            <h2 className="text-2xl font-bold font-display text-white mb-6">Key Features</h2>
            <ul className="list-disc pl-6 space-y-3 text-slate-300">
              {project.features.map((feature, idx) => (
                <li key={idx} className="leading-relaxed">{feature}</li>
              ))}
            </ul>
          </div>

          {/* Outcome */}
          <div className="glass p-8 rounded-3xl border-l-4 border-brand-purple">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Project Outcome</h3>
            <p className="text-xl font-medium text-white italic">"{project.outcome}"</p>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
