import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import './App.css'

function App() {

  return (
    <main className="app-shell bg-[#f7f3ea] text-slate-900 min-h-screen relative">
      <div className="app-shell__grid" aria-hidden="true" />
      <div className="app-shell__orb app-shell__orb--top" aria-hidden="true" />
      <div className="app-shell__orb app-shell__orb--bottom" aria-hidden="true" />

      <div className="relative z-10">
      <Navbar />
      <Hero />

      <About />

      <Skills />

      <Projects />

      <div className="mx-auto grid max-w-screen-2xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Resume />

        <Contact />
      </div>

      <Footer />
      </div>
    </main>
  )
}

export default App
