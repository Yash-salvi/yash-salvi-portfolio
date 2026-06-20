import { useState } from 'react';
import { motion } from 'framer-motion';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Absolute Fullscreen preloader */}
      <Preloader finishLoading={() => setLoading(false)} />

      {/* Main Experience Layout */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative min-h-screen w-full bg-pure-black text-white selection:bg-electric-blue/30 selection:text-white"
        >
          {/* Custom Interactive Cursor */}
          <Cursor />

          {/* Frosted Floating Header */}
          <Navbar />

          {/* Sequential Section Components */}
          <main className="w-full flex flex-col items-center">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Credentials />
            <Contact />
          </main>

          {/* Footer & Scroll-To-Top button */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}

export default App;
