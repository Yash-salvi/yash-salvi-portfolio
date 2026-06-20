import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ finishLoading }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(finishLoading, 600); // Allow time for exit transition
    }, 2800);

    return () => clearTimeout(timer);
  }, [finishLoading]);

  // SVG drawing motion settings
  const pathVariants = {
    hidden: { opacity: 0, pathLength: 0 },
    visible: {
      opacity: 1,
      pathLength: 1,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      }
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-pure-black select-none"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -100,
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] }
          }}
        >
          {/* Logo animation container */}
          <div className="relative flex flex-col items-center justify-center">
            {/* Pulsing circular outer aura */}
            <motion.div
              className="absolute w-44 h-44 rounded-full border border-electric-blue/20"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{
                scale: [0.8, 1.2, 1],
                opacity: [0, 0.4, 0],
                borderColor: ["#00bfff", "#9b5de5", "#00bfff"]
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />

            <svg
              className="w-32 h-32 text-white"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Monogram drawing of 'Y' */}
              <motion.path
                d="M30 25 L50 50 L70 25 M50 50 L50 75"
                stroke="url(#preloader-gradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                variants={pathVariants}
                initial="hidden"
                animate="visible"
              />
              {/* Monogram drawing of 'S' */}
              <motion.path
                d="M35 75 C45 80, 65 80, 65 68 C65 58, 35 62, 35 52 C35 42, 65 42, 60 50"
                stroke="url(#preloader-gradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                variants={pathVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.5 }}
              />

              <defs>
                <linearGradient id="preloader-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00bfff" />
                  <stop offset="100%" stopColor="#9b5de5" />
                </linearGradient>
              </defs>
            </svg>

            {/* Glowing background blob */}
            <div className="absolute w-32 h-32 rounded-full bg-gradient-to-tr from-electric-blue/10 to-neon-purple/10 blur-xl z-[-1]" />
          </div>

          {/* Under monogram text */}
          <motion.div
            className="mt-6 flex flex-col items-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <span className="font-space font-bold tracking-[0.4em] text-lg text-white">YASH SALVI</span>
            <span className="font-sans text-xs text-electric-blue/60 mt-1 uppercase tracking-widest">Welcome To My Portfolio</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
