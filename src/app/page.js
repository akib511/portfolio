import Navbar from "@/components/Navbar";
import Intro from "@/components/Intro";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
// import Projects from "../components/Projects"
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Projects from "@/components/Projects";
import GitHubActivity from "@/components/GitHubActivity";
import Activities from "@/components/Activities";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans selection:bg-red-600/30 selection:text-white">
      <Intro />

      <Navbar />

      <main className="flex-1">
        <Hero />

        <About />

        <Skills />

        <Projects />

        <Experience />

        <Activities />

        <GitHubActivity />

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
