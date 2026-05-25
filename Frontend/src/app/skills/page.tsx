import Navbar from "@/components/Navbar";
import Skills from "@/sections/Skills";
import Footer from "@/components/Footer";
import Background from "@/components/Background";

export default function SkillsPage() {
  return (
    <main className="relative">
      <Background />
      <Navbar />
      <div className="pt-30">
        <Skills />
      </div>
      <Footer />
    </main>
  );
}
