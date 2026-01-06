import React from 'react';
import { useLenis } from './hooks/useLenis';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Footer from './components/layout/Footer';
import ParallaxBackground from './components/layout/ParallaxBackground';

function App() {
  useLenis();

  return (
    <main className="bg-black min-h-screen text-white selection:bg-blue-500 selection:text-white relative">
      <Navbar />
      
      {/* Global Background */}
      <ParallaxBackground />

      {/* Hero handles its own 3D canvas, so it sits on top or blends */}
      <div className="relative z-10">
        <Hero />
      </div>

      <div className="relative z-20">
        <About />
        <Projects />
        <Experience />
        <Footer />
      </div>
    </main>
  );
}

export default App;
