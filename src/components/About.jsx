import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// Stat counter sub-component
function StatCounter({ value, suffix = "", duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value);
    if (start === end) return;

    const totalSteps = 40;
    const stepDuration = (duration * 1000) / totalSteps;
    const increment = Math.ceil(end / totalSteps);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-space font-bold text-4xl sm:text-5xl text-white block">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full py-24 px-6 md:px-12 bg-pure-black border-b border-glass-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto z-10 relative">

        {/* Section Header */}
        <div className="flex flex-row items-center gap-4 mb-16">
          <h2 className="font-syne font-extrabold text-3xl sm:text-5xl text-white tracking-tight uppercase">
            About Me
          </h2>
          <div className="h-[2px] flex-1 bg-gradient-to-r from-electric-blue/50 to-transparent" />
          <span className="font-space text-xs text-electric-blue tracking-widest uppercase">01 / Profile</span>
        </div>

        {/* Biography & Counter Stats (Full Width Centered) */}
        <div className="max-w-3xl mx-auto flex flex-col text-left">
          <h3 className="font-space text-2xl sm:text-3xl font-bold text-white mb-6 tracking-tight leading-snug">
            Circuits Taught Me <span className="text-gradient">Systems.</span> Code Lets Me <span className="text-gradient">Build Them.</span>
          </h3>

          <p className="text-neutral-400 font-sans text-base sm:text-lg leading-relaxed mb-5 font-light">
            Hi, I'm Yash Salvi — I design and build full-stack web applications with a backend-first mindset. With a foundation in Electronics & Telecommunication Engineering, I bring a hardware-to-software perspective that shapes how I architect systems. My focus is clean Spring Boot backends, structured MySQL schemas, and fluid React.js frontends — built to scale and easy to maintain.
          </p>

          <p className="text-neutral-400 font-sans text-base sm:text-lg leading-relaxed mb-10 font-light">
            One opportunity is all I need to prove what I can build.
          </p>

          {/* Counters */}
          <div className="grid grid-cols-3 gap-6 border-t border-glass-border pt-8">
            <div>
              <StatCounter value="6" suffix="+" />
              <span className="font-space text-[10px] sm:text-xs text-neutral-500 uppercase tracking-widest mt-2 block">
                Projects Built
              </span>
            </div>
            <div>
              <StatCounter value="5" suffix="+" />
              <span className="font-space text-[10px] sm:text-xs text-neutral-500 uppercase tracking-widest mt-2 block">
                Certifications
              </span>
            </div>
            <div>
              <StatCounter value="1" suffix="" />
              <span className="font-space text-[10px] sm:text-xs text-neutral-500 uppercase tracking-widest mt-2 block">
                Research Papers
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle background glow */}
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-electric-blue/5 blur-[100px] pointer-events-none" />
    </section>
  );
}
