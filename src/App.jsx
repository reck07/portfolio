import { useEffect, useState } from "react";
import ScrollProgress from "./components/ScrollProgress";
import VideoBackground from "./components/VideoBackground";
import BootScreen from "./components/BootScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import TechMarquee from "./components/TechMarquee";
import About from "./components/About";
import Journey from "./components/Journey";
import Experience from "./components/Experience";
import Projects from "./components/Projects.jsx";
import AITools from "./components/AITools";
import Skills from "./components/Skills";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [booting, setBooting] = useState(() => {
    try {
      return !sessionStorage.getItem("booted");
    } catch {
      return true;
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "light");
  }, []);

  useEffect(() => {
    document.body.style.overflow = booting ? "hidden" : "";
    if (!booting) {
      try {
        sessionStorage.setItem("booted", "1");
      } catch {
        /* noop */
      }
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [booting]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll("#hero, .section"));
    elements.forEach((el) => el.classList.add("reveal-section"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [booting]);

  return (
    <>
      {booting && <BootScreen onDone={() => setBooting(false)} />}
      <VideoBackground />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <TechMarquee />
        <About />
        <Journey />
        <Experience />
        <Projects />
        <AITools />
        <Skills />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
