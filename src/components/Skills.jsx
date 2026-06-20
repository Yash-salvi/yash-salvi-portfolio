import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData } from '../data/skills';
import { 
  FaJava, 
  FaReact, 
  FaBootstrap, 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaDatabase, 
  FaGitAlt, 
  FaGithub, 
  FaServer, 
  FaLock, 
  FaTerminal, 
  FaCode
} from 'react-icons/fa';
import { 
  SiSpringboot, 
  SiHibernate, 
  SiSpring, 
  SiPostman, 
  SiMysql, 
  SiEclipseide, 
  SiNetlify 
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

const categories = ['Languages', 'Frameworks', 'Backend', 'Database', 'Tools'];

const getSkillStyle = (category) => {
  switch (category) {
    case 'Languages':
      return {
        borderColor: 'border-orange-500/30 hover:border-orange-500/80',
        glowColor: 'rgba(249, 115, 22, 0.4)',
        hoverGlow: '0 0 15px rgba(249, 115, 22, 0.45)',
        boxShadow: '0 0 8px rgba(249, 115, 22, 0.2)'
      };
    case 'Frameworks':
      return {
        borderColor: 'border-cyan-500/30 hover:border-cyan-500/80',
        glowColor: 'rgba(6, 182, 212, 0.4)',
        hoverGlow: '0 0 15px rgba(6, 182, 212, 0.45)',
        boxShadow: '0 0 8px rgba(6, 182, 212, 0.2)'
      };
    case 'Backend':
      return {
        borderColor: 'border-purple-500/30 hover:border-purple-500/80',
        glowColor: 'rgba(168, 85, 247, 0.4)',
        hoverGlow: '0 0 15px rgba(168, 85, 247, 0.45)',
        boxShadow: '0 0 8px rgba(168, 85, 247, 0.2)'
      };
    case 'Database':
      return {
        borderColor: 'border-emerald-500/30 hover:border-emerald-500/80',
        glowColor: 'rgba(16, 185, 129, 0.4)',
        hoverGlow: '0 0 15px rgba(16, 185, 129, 0.45)',
        boxShadow: '0 0 8px rgba(16, 185, 129, 0.2)'
      };
    case 'Tools':
      return {
        borderColor: 'border-pink-500/30 hover:border-pink-500/80',
        glowColor: 'rgba(236, 72, 153, 0.4)',
        hoverGlow: '0 0 15px rgba(236, 72, 153, 0.45)',
        boxShadow: '0 0 8px rgba(236, 72, 153, 0.2)'
      };
    default:
      return {
        borderColor: 'border-white/20 hover:border-white/60',
        glowColor: 'rgba(255, 255, 255, 0.4)',
        hoverGlow: '0 0 15px rgba(255, 255, 255, 0.45)',
        boxShadow: '0 0 8px rgba(255, 255, 255, 0.2)'
      };
  }
};

const getSkillIcon = (name) => {
  switch (name.toLowerCase()) {
    case 'java':
      return <FaJava className="text-[#f89820] text-2xl md:text-3xl animate-pulse" />;
    case 'spring boot':
      return <SiSpringboot className="text-[#6db33f] text-2xl md:text-3xl" />;
    case 'hibernate':
      return <SiHibernate className="text-[#b5baad] text-2xl md:text-3xl" />;
    case 'react':
      return <FaReact className="text-[#61dafb] text-2xl md:text-3xl animate-spin-slow" style={{ animationDuration: '14s' }} />;
    case 'bootstrap':
      return <FaBootstrap className="text-[#7952b3] text-2xl md:text-3xl" />;
    case 'html5':
      return <FaHtml5 className="text-[#e34f26] text-2xl md:text-3xl animate-pulse" />;
    case 'css5':
      return <FaCss3Alt className="text-[#1572b6] text-2xl md:text-3xl animate-pulse" />;
    case 'javascript':
      return <FaJs className="text-[#f7df1e] text-2xl md:text-3xl" />;
    case 'sql':
      return <FaDatabase className="text-[#00758f] text-2xl md:text-3xl" />;
    case 'pl/sql':
      return <FaDatabase className="text-[#f89820] text-2xl md:text-3xl" />;
    case 'jdbc':
      return <FaTerminal className="text-[#00bfff] text-2xl md:text-3xl" />;
    case 'spring security':
      return <FaLock className="text-[#6db33f] text-2xl md:text-3xl" />;
    case 'spring mvc':
      return <SiSpring className="text-[#6db33f] text-2xl md:text-3xl" />;
    case 'rest api':
      return <TbApi className="text-[#00bfff] text-3xl md:text-4xl" />;
    case 'git':
      return <FaGitAlt className="text-[#f05032] text-2xl md:text-3xl" />;
    case 'github':
      return <FaGithub className="text-white text-2xl md:text-3xl" />;
    case 'postman':
      return <SiPostman className="text-[#ff6c37] text-2xl md:text-3xl" />;
    case 'mysqlworkbench':
      return <SiMysql className="text-[#4479a1] text-2xl md:text-3xl" />;
    case 'eclipse':
      return <SiEclipseide className="text-[#2c2255] text-2xl md:text-3xl" />;
    case 'netlify':
      return <SiNetlify className="text-[#00ad9f] text-2xl md:text-3xl" />;
    default:
      return <FaTerminal className="text-white text-2xl md:text-3xl" />;
  }
};

const getSkillCoords = (index, total, isMobile) => {
  const angle = (index / total) * 2 * Math.PI;
  if (isMobile) {
    if (total <= 6) {
      const radius = 70;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius
      };
    } else {
      // Very compact nested circles for mobile
      const radius = index % 2 === 0 ? 75 : 115;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius
      };
    }
  } else {
    if (total <= 6) {
      const radius = 110;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius
      };
    } else {
      // Balanced circles for desktop
      const radius = index % 2 === 0 ? 130 : 190;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius
      };
    }
  }
};

const getOrbitPath = (coords, index, radius = 10) => {
  // Stagger the initial phase angle of the orbit based on index
  const phase = (index % 4) * (Math.PI / 2);
  const steps = 6;
  const x = [];
  const y = [];
  
  for (let i = 0; i <= steps; i++) {
    const angle = phase + (i / steps) * 2 * Math.PI;
    x.push(coords.x + radius * Math.cos(angle));
    y.push(coords.y + radius * Math.sin(angle));
  }
  
  return { x, y };
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isMobile, setIsMobile] = useState(false);
  const sandboxRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Filter skills based on selected tab
  const displayedSkills = activeCategory === 'All'
    ? skillsData
    : skillsData.filter(skill => skill.category === activeCategory);

  return (
    <section 
      id="skills" 
      className="relative w-full py-20 px-6 md:px-12 bg-pure-black border-b border-glass-border overflow-hidden"
    >
      {/* Glow asset */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-row items-center gap-4 mb-12">
          <h2 className="font-syne font-extrabold text-3xl sm:text-5xl text-white tracking-tight uppercase">
            My Tech Stack
          </h2>
          <div className="h-[2px] flex-1 bg-gradient-to-r from-electric-blue/50 to-transparent" />
          <span className="font-space text-xs text-electric-blue tracking-widest uppercase">02 / Skills</span>
        </div>

        {/* Category Navigation System */}
        <div className="flex flex-wrap gap-2.5 mb-8 justify-center font-space text-xs sm:text-sm">
          {['All', ...categories].map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-5 py-2 rounded-full border transition-all duration-300 font-medium cursor-pointer ${
                  isActive 
                    ? 'border-electric-blue text-white shadow-[0_0_12px_rgba(0,191,255,0.2)] bg-electric-blue/10' 
                    : 'border-white/10 text-neutral-400 hover:border-white/30 hover:text-white'
                }`}
              >
                {category}
                {isActive && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 rounded-full bg-electric-blue/5 z-[-1]"
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Unified Interactive Cyber-Sandbox Playground */}
        <div 
          ref={sandboxRef}
          className="relative w-full h-[360px] md:h-[460px] max-w-4xl mx-auto rounded-2xl bg-glass-card/30 border border-glass-border p-4 md:p-8 overflow-hidden grid-matrix flex items-center justify-center select-none"
        >
          {/* Cyber Laser Scanline overlay */}
          <motion.div 
            className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-electric-blue/20 to-transparent pointer-events-none z-0"
            animate={{ y: [0, 460, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
          />

          {/* Diagnostic telemetry HUD overlay */}
          <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-white/20 pointer-events-none" />
          <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-white/20 pointer-events-none" />
          <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/20 pointer-events-none" />
          <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/20 pointer-events-none" />

          <div className="absolute bottom-2.5 left-4 right-4 flex justify-between font-space text-[8px] md:text-[9px] text-neutral-500 uppercase tracking-widest pointer-events-none">
            <span>INDEX_INTEGRITY: SECURE</span>
            <span>SKILLS_LOADED: {displayedSkills.length}</span>
            <span>HUD: PLAYGROUND_ON</span>
          </div>

          <div className="absolute top-2.5 right-4 font-space text-[8px] md:text-[9px] text-neutral-500 uppercase tracking-widest pointer-events-none">
            <span>CATEGORY: {activeCategory.toUpperCase()}</span>
          </div>

          {/* Circular float bubble mapping */}
          <div className="relative w-full h-full flex items-center justify-center z-10">
            <AnimatePresence mode="popLayout">
              {displayedSkills.map((skill, index) => {
                const style = getSkillStyle(skill.category);
                const coords = getSkillCoords(index, displayedSkills.length, isMobile);
                const orbit = getOrbitPath(coords, index, isMobile ? 5 : 10);
                
                return (
                  <motion.div
                    key={skill.name}
                    layout
                    initial={{ opacity: 0, scale: 0.3 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      x: orbit.x,
                      y: orbit.y
                    }}
                    transition={{
                      x: { duration: 8 + (index % 3) * 2, repeat: Infinity, ease: "linear" },
                      y: { duration: 8 + (index % 3) * 2, repeat: Infinity, ease: "linear" },
                      scale: { duration: 0.25 },
                      opacity: { duration: 0.25 }
                    }}
                    exit={{ opacity: 0, scale: 0.3, transition: { duration: 0.2 } }}
                    drag
                    dragConstraints={sandboxRef}
                    dragElastic={0.4}
                    dragTransition={{ bounceStiffness: 400, bounceDamping: 20 }}
                    whileDrag={{ 
                      scale: 1.15, 
                      zIndex: 100,
                      boxShadow: style.hoverGlow,
                      cursor: 'grabbing'
                    }}
                    whileHover={{ 
                      scale: 1.08,
                      borderColor: style.glowColor,
                      boxShadow: style.hoverGlow,
                    }}
                    style={{ 
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      boxShadow: style.boxShadow,
                      backgroundColor: 'rgba(5, 5, 5, 0.85)'
                    }}
                    className={`w-16 h-16 md:w-24 md:h-24 -translate-x-1/2 -translate-y-1/2 border ${style.borderColor} rounded-full flex flex-col items-center justify-center p-2 md:p-3 text-center cursor-grab active:cursor-grabbing transition-colors duration-300`}
                  >
                    {/* Brand Icon */}
                    <div className="flex items-center justify-center h-6 w-6 md:h-10 md:w-10">
                      {getSkillIcon(skill.name)}
                    </div>
                    {/* Tech Name */}
                    <span className="font-space font-medium text-[8px] md:text-[10px] text-neutral-200 mt-0.5 md:mt-1 uppercase tracking-wider truncate max-w-full">
                      {skill.name === 'MySQLWorkbench' ? 'MySQL' : skill.name}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
