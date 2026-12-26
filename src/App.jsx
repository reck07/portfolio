import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import CaseStudies from "./components/CaseStudies";
import Work from "./components/Work";
import Journey from "./components/Journey";
import TechBytez from "./components/TechBytez";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <CaseStudies />
        <Work />
        <Journey />
        <TechBytez />
        <Certificates />
        <Contact />
      </main>
    </>
  );
}

export default App;
