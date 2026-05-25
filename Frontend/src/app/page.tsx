import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import Footer from "@/components/Footer";
import Background from "@/components/Background";

export default function Home() {
  return (
    <main className="relative">
      <Background />
      <Navbar />
      <Hero />
      <Footer />
    </main>
  );
}
