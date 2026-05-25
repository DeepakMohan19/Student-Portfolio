import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsClient from "@/components/ProjectsClient";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Deepak Mohan - Resume Projects",
  description:
    "Projects presented in my resume, showcasing full-stack applications built with the MERN stack and modern web tooling.",
};

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen flex flex-col bg-[#0B0B0C]">
      <Navbar />
      <ProjectsClient projects={projects} />
      <Footer />
    </main>
  );
}
