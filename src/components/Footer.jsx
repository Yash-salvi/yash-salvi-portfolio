import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScrollVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScrollVisibility);
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full py-10 bg-pure-black border-t border-glass-border overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
        
        {/* Monogram Footer text */}
        <p className="font-outfit text-xs tracking-wider text-neutral-400 font-semibold">
          &copy; {new Date().getFullYear()} Yash Salvi. All Rights Reserved.
        </p>

        {/* Small stack label */}
        <p className="font-outfit text-[10px] text-neutral-500 uppercase tracking-[0.22em] font-bold">
          React &bull; Tailwind v4 &bull; Framer Motion
        </p>

      </div>

      {/* Floating Scroll To Top Trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            whileHover={{ 
              scale: 1.1,
              borderColor: '#00bfff',
              boxShadow: '0 0 15px rgba(0, 191, 255, 0.4)'
            }}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-glass-card border border-glass-border text-white flex items-center justify-center transition-colors clickable focus:outline-none"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} className="text-electric-blue" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
