import Navbar from "@/components/Navbar";
import About from "@/sections/About";
import Footer from "@/components/Footer";
import Background from "@/components/Background";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen">
      <Background />
      <Navbar />
      <div className="pt-30">
        <About />
      </div>
      <Footer />
    </main>
  );
}
