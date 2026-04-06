import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Stack from "./components/stack/Stack";
import Projects from "./components/projects/ProjectCard";
import Experience from "./components/experience/ExperienceCard";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";

export default function App() {
  return (
    <main className="bg-primary dark:bg-primary light:bg-gray-50 min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Stack />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}