import dynamic from "next/dynamic";
import Hero from "@/components/sections/hero/Hero";
import Footer from "@/components/layout/Footer";

const About = dynamic(() => import("@/components/sections/About"));
const Projects = dynamic(() => import("@/components/sections/Projects"));
const TechStack = dynamic(() => import("@/components/sections/TechStack"));
const Contact = dynamic(() => import("@/components/sections/Contact"));

export default function HomePage() {
  return (
    <div className="w-full">
      {/* AI and software-focused first impression layer */}
      <Hero />

      {/* Academic journey, internship, research, and personal timeline */}
      <About />

      {/* Engineering projects, internship contributions, and research work */}
      <Projects />

      {/* Modern tech stack grid and certifications */}
      <TechStack />

      {/* Minimalist and accessible glass-morphic contact layer */}
      <Contact />

      {/* Integrated global footer */}
      <Footer />
    </div>
  );
}
