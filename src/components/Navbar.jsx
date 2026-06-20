import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Credentials', href: '#credentials' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [time, setTime] = useState(() => {
    const date = new Date();
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
  });

  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setTime(date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }));
    };
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // 1. Frosted header background transition
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // 2. Active section tracking based on top proximity to navbar
      const sections = ['hero', 'about', 'skills', 'projects', 'credentials', 'contact'];

      // Edge case: near top of page
      if (window.scrollY < 120) {
        setActiveSection('hero');
        return;
      }

      // Edge case: at the very bottom of the page
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50;
      if (isAtBottom) {
        setActiveSection('contact');
        return;
      }

      const threshold = 160; // navbar height + breathing room offset
      let activeId = 'hero';
      let maxTop = -Infinity;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // We select the section that is at or above the threshold
          // and has the highest top value (closest to the threshold)
          if (rect.top <= threshold && rect.top > maxTop) {
            maxTop = rect.top;
            activeId = id;
          }
        }
      }

      setActiveSection(activeId);
    };

    window.addEventListener('scroll', handleScroll);
    // Initial call to set active section on mount
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      setMobileMenuOpen(false);
      setActiveSection(id);
      const yOffset = -80; // height of fixed navbar
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
            ? 'bg-pure-black/70 backdrop-blur-md border-b border-glass-border py-4'
            : 'bg-transparent py-6'
          }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo Monogram */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="group relative flex items-center justify-center font-syne font-extrabold text-2xl tracking-tight text-white select-none clickable"
          >
            <motion.span
              className="text-gradient"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              YS
            </motion.span>
            {/* Glow dot */}
            <span className="absolute -right-2 bottom-1 w-1.5 h-1.5 bg-electric-blue rounded-full shadow-[0_0_8px_#00bfff]" />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 font-space text-sm font-medium tracking-wide">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-2 transition-colors duration-300 clickable hover:text-white group ${isActive ? 'text-white' : 'text-neutral-400'
                    }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-electric-blue to-neon-purple shadow-[0_1px_8px_rgba(0,191,255,0.6)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {!isActive && (
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-electric-blue/30 transition-all duration-300 group-hover:w-full" />
                  )}
                </a>
              );
            })}

            {/* Real-time digital clock */}
            <div className="font-mono text-xs tracking-wider text-neutral-400 bg-neutral-900/40 border border-electric-blue/10 px-3 py-1.5 rounded-md flex items-center gap-2 select-none shadow-[0_0_15px_rgba(0,191,255,0.05)] pointer-events-none ml-2">
              <span className="w-1.5 h-1.5 rounded-full bg-electric-blue animate-pulse" />
              <span className="text-electric-blue uppercase text-[10px] tracking-[0.2em] font-semibold"></span>
              <span className="text-white font-semibold">{time}</span>
            </div>
          </div>

          {/* Mobile elements wrapper */}
          <div className="flex md:hidden items-center gap-4">
            {/* Mobile Clock (Visible on mobile screens) */}
            <div className="font-mono text-[10px] tracking-wider text-neutral-400 bg-neutral-900/40 border border-electric-blue/10 px-2.5 py-1.5 rounded-md flex items-center gap-1.5 select-none shadow-[0_0_10px_rgba(0,191,255,0.05)] pointer-events-none">
              <span className="w-1 h-1 rounded-full bg-electric-blue animate-pulse" />
              <span className="text-white font-semibold">{time.replace(/ AM| PM/i, '')}</span>
            </div>

            {/* Mobile Hamburger Trigger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="text-white hover:text-electric-blue transition-colors focus:outline-none p-1 clickable"
              aria-label="Open Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Fullscreen Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-pure-black flex flex-col justify-center items-center"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
          >
            {/* Close Button */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white hover:text-neon-purple transition-colors p-2 clickable"
              aria-label="Close Menu"
            >
              <X size={28} />
            </button>

            {/* Overlay Navigation Links */}
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((link, index) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`font-syne font-bold text-3xl tracking-wide uppercase transition-colors hover:text-electric-blue ${isActive ? 'text-white' : 'text-neutral-500'
                      }`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index + 0.2, duration: 0.4 }}
                  >
                    {link.name}
                  </motion.a>
                );
              })}
            </div>

            {/* Overlay background decorative blob */}
            <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-neon-purple/10 blur-[100px] pointer-events-none" />
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-electric-blue/10 blur-[100px] pointer-events-none" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
