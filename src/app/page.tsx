import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Values from "@/components/Values";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CircuitBackground from "@/components/CircuitBackground";
import WhatsAppBot from "@/components/WhatsAppBot";
import MobileNav from "@/components/MobileNav";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#f2f2f0] text-[#111111]">
      <CircuitBackground />
      <div className="relative z-10" style={{ isolation: "auto" }}>
        <Navbar />
        <Hero />
        <Services />
        <Stats />
        <Values />
        <Contact />
        <Footer />
      </div>
      <WhatsAppBot />
    </main>
  );
}
