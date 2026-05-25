import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Background from "@/components/Background";
import { ArrowLeft } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <main className="relative min-h-screen flex flex-col">
      <Background />
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center pt-24">
        <div className="text-center px-6">
          <div className="text-9xl mb-6 opacity-20 font-display font-bold text-brand-purple">404</div>
          <h1 className="text-3xl md:text-4xl font-bold font-display mb-4">
            Project Not Found
          </h1>
          <p className="text-slate-400 max-w-md mx-auto mb-8">
            The project you're looking for doesn't exist or has been moved. 
            Check out my other work below!
          </p>
          <Link 
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient text-white font-semibold hover:glow transition-all"
          >
            <ArrowLeft size={20} />
            Back to All Projects
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
