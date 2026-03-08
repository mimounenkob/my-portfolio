import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import bg from "./assets/img.png";
import ParticlesBg from "./components/ParticlesBg";
import Experience from "./sections/Experience";
import Certifications from "./sections/Certifications";

export default function App() {
  return (
    <div
  className="min-h-screen text-lighttext bg-cover bg-center relative"
  style={{ backgroundImage: `url(${bg})` }}
>
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
    <ParticlesBg />
   <div className="relative z-10">
      <Navbar />
      <Hero />
      <Experience />
      <About />
      <Certifications />
      <Projects />
      <Contact />
      <Footer />
    </div>
    </div>
  );
}