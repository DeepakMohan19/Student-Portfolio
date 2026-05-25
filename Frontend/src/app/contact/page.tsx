import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactSection from "@/sections/Contact";
import Footer from "@/components/Footer";
import Background from "@/components/Background";

export const metadata: Metadata = {
  title: "Contact | Deepak Mohan - Frontend Developer",
  description: "Get in touch with Deepak Mohan for frontend development opportunities and collaborations.",
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen flex flex-col">
      <Background />
      <Navbar />
      <div className="flex-grow pt-24">
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}
