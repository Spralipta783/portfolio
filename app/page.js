import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      {/* Ambient background orbs */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] h-[520px] w-[520px] rounded-full bg-accent-purple/25 blur-[140px] animate-blob" />
        <div className="absolute top-[30%] right-[-10%] h-[460px] w-[460px] rounded-full bg-accent-blue/20 blur-[140px] animate-blob" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-[-10%] left-[20%] h-[420px] w-[420px] rounded-full bg-accent-pink/15 blur-[140px] animate-blob" style={{ animationDelay: "6s" }} />
      </div>

      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Skills />
      <Projects />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
