import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Folder, Briefcase, Code } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projectsData } from '../data/projects';

// Custom 3D Tilt Card Wrapper Component
function TiltCard({ children, className, glowColor = 'rgba(0, 191, 255, 0.4)' }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)'
  });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Relative mouse positions from card center
    const x = e.clientX - rect.left - width / 2;
    const y = e.clientY - rect.top - height / 2;

    // Degrees of rotation (max 15 degrees)
    const rotateX = -(y / (height / 2)) * 15;
    const rotateY = (x / (width / 2)) * 15;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
      boxShadow: `0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px ${glowColor}`
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
      boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)'
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...tiltStyle,
        transition: 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease-out'
      }}
      className={className}
    >
      {children}
    </div>
  );
}

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardAnimVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15
      }
    }
  };

  return (
    <section 
      id="projects" 
      className="relative w-full py-28 px-6 md:px-12 bg-pure-black border-b border-glass-border overflow-hidden"
    >
      {/* Decorative Blob */}
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-electric-blue/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-row items-center gap-4 mb-16">
          <h2 className="font-syne font-extrabold text-3xl sm:text-5xl text-white tracking-tight uppercase">
            Things I've Built 🚀
          </h2>
          <div className="h-[2px] flex-1 bg-gradient-to-r from-electric-blue/50 to-transparent" />
          <span className="font-space text-xs text-electric-blue tracking-widest uppercase">03 / Projects</span>
        </div>

        {/* Project Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {projectsData.map((project) => {
            // Pick a glow accent color based on category
            const isBackendOnly = project.category === 'Backend';
            const accentGlow = isBackendOnly 
              ? 'rgba(155, 93, 229, 0.25)' // Purple for backend
              : 'rgba(0, 191, 255, 0.25)'; // Blue for others

            return (
              <motion.div key={project.id} variants={cardAnimVariants} className="h-full">
                <TiltCard 
                  glowColor={accentGlow}
                  className="relative flex flex-col justify-between h-full bg-glass-card rounded-2xl p-5 border border-glass-border overflow-hidden clickable-card"
                >
                  <div className="flex flex-col h-full">
                    {/* Project Image */}
                    <div className="w-full aspect-[16/10] rounded-xl overflow-hidden mb-4 relative group/img border border-white/5">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105" 
                      />
                      {project.category && (
                        <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-pure-black/75 backdrop-blur-md rounded font-space text-[9px] font-bold tracking-wider text-white uppercase border border-white/10">
                          {project.category}
                        </div>
                      )}
                    </div>

                    {/* Title with Icon */}
                    <div className="flex items-start gap-2 mb-2">
                      {project.icon === 'briefcase' ? (
                        <Briefcase className="w-4 h-4 text-electric-blue shrink-0 mt-1" />
                      ) : (
                        <Folder className="w-4 h-4 text-electric-blue shrink-0 mt-1" />
                      )}
                      <h3 className="font-syne font-bold text-base text-electric-blue text-left line-clamp-2">
                        {project.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-neutral-400 font-sans text-[13px] text-left leading-relaxed mb-4 font-light line-clamp-3 flex-grow">
                      {project.description}
                    </p>

                    {/* Tech stack badges */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span 
                          key={tag} 
                          className="px-2 py-0.5 bg-white/5 rounded font-space text-[10px] font-medium text-neutral-300 border border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-2 mt-auto pt-3 border-t border-white/5">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white rounded-lg border border-white/10 font-space text-[11px] font-semibold transition-all duration-300"
                        aria-label="GitHub Repository"
                      >
                        <FaGithub size={12} />
                        <span>GitHub</span>
                      </a>
                      {project.live && project.live !== '#' && (
                        <a 
                          href={project.live} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-electric-blue hover:bg-electric-blue/90 text-white rounded-lg font-space text-[11px] font-bold transition-all duration-300 shadow-md shadow-electric-blue/20"
                          aria-label="Live Demo"
                        >
                          <ExternalLink size={12} />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
