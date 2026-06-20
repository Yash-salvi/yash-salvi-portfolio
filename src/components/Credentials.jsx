import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, BookOpen, Download, ExternalLink, FileText, CheckCircle } from 'lucide-react';

const educationData = [

  {
    id: 1,
    title: 'B.E. Electronics & Telecommunication',
    institution: 'University of Mumbai',
    period: '2022 – 2026',
    description: 'Gained hands-on exposure to circuit design, PCB, VLSI, Arduino, and Raspberry Pi alongside core software fundamentals including C++, Python, DSA, and DBMS. This hardware-to-software foundation strengthens my full-stack development perspective.',
    icon: <BookOpen className="w-5 h-5 text-neon-purple" />,
    side: 'right'
  },
  {
    id: 2,
    title: 'Full Stack Devlopment with Java',
    institution: 'ITVedant',
    period: '2026',
    description: 'Specializing in advanced Java architectures, enterprise backend logic using Spring Boot, Hibernate ORM, REST API integrations, and database operations alongside frontend foundations (React, JavaScript).',
    icon: <Award className="w-5 h-5 text-electric-blue" />,
    side: 'left'
  },
  {
    id: 3,
    title: '12th grade',
    institution: 'New English School & Jr. College, Patpanhale(Shringartali)',
    period: '2020 – 2022',
    description: 'HSC (PCMB)',
    icon: <BookOpen className="w-5 h-5 text-neon-purple" />,
    side: 'right'
  }

];

const certificatesData = [
  {
    id: 1,
    title: 'Java Full Stack Developer Certificate',
    issuer: 'ITVedant',
    date: '2026',
    link: 'https://drive.google.com/file/d/1pOnkX1JKBuxgu-qDaeqkZWBbOaIY_o2d/view?usp=drive_link'
  },
  {
    id: 2,
    title: 'Oracle Certified Foundation Associate',
    issuer: 'Oracle',
    date: '2025',
    link: 'https://drive.google.com/file/d/1AilXJz_-o2lX7gvBaat6YQICfDVuD9QW/view?usp=drive_link'
  },
  {
    id: 3,
    title: 'SQL Certificate',
    issuer: 'IBM Skills Network',
    date: '2026',
    link: 'https://drive.google.com/file/d/1wvEQ1-tNCHbrStk4urvZyp6hocvc70LU/view?usp=drive_link'
  },
  {
    id: 4,
    title: 'Gen AI Cloud Infrastructure Foundation Associate',
    issuer: 'Oracle',
    date: '2025',
    link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=CF604DA86EDE39A4C9AA96189BDA7C20FA14E07790625B22FE3EF0E2C80BD6AB'
  },
  {
    id: 5,
    title: 'WebDevelopment',
    issuer: 'ITVedant',
    date: '2025',
    link: 'https://drive.google.com/file/d/1cPgf6sA08RiN22Kyi67NP0PIBy7mWZBi/view?usp=drive_link'
  },
  {
    id: 6,
    title: 'Published Research Paper',
    issuer: 'IJCRT',
    date: '2026',
    description: 'Published a research paper in IJCRT on Cross Domain Sentiment Analysis using AI & ML — exploring NLP-based sentiment classification across diverse domains using AI and ML techniques.',
    link: 'https://drive.google.com/file/d/1Un70hEx-DJVF_YfqDJg-_CiuBh7O86G4/view?usp=drive_link'
  }
];

const getEmbedLink = (url) => {
  if (!url) return null;
  if (url.includes('drive.google.com')) {
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    return match ? `https://drive.google.com/file/d/${match[1]}/preview` : null;
  }
  return null;
};

export default function Credentials() {
  const [activeTab, setActiveTab] = useState('Education');

  const resumeLink = 'https://drive.google.com/file/d/1r-Nnmi-WVAK2Prf-Z0-NptFmElsdheH4/view?usp=drive_link';

  const lineVariants = {
    hidden: { height: 0 },
    visible: {
      height: '100%',
      transition: { duration: 1.2, ease: 'easeInOut' }
    }
  };

  const itemLeftVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  const itemRightVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: (index) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: index * 0.1,
        duration: 0.4,
        ease: 'easeOut'
      }
    })
  };

  return (
    <section
      id="credentials"
      className="relative w-full py-28 px-6 md:px-12 bg-pure-black border-b border-glass-border overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-1/4 w-[35vw] h-[35vw] rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">

        {/* Section Header */}
        <div className="flex flex-row items-center gap-4 mb-16">
          <h2 className="font-syne font-extrabold text-3xl sm:text-5xl text-white tracking-tight uppercase">
            Qualifications & Credentials
          </h2>
          <div className="h-[2px] flex-1 bg-gradient-to-r from-electric-blue/50 to-transparent" />
          <span className="font-space text-xs text-electric-blue tracking-widest uppercase">04 / Credentials</span>
        </div>

        {/* Custom Tab Selector (Matches screenshot layout) */}
        <div className="flex bg-neutral-950 border border-white/10 rounded-full p-1.5 max-w-md mx-auto mb-20 relative select-none">
          {['Education', 'Certificates🏅', 'Resume'].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative flex-1 py-3 text-xs sm:text-sm font-space font-medium tracking-wide transition-all duration-300 rounded-full focus:outline-none clickable z-10 ${isActive ? 'text-white font-bold' : 'text-neutral-500 hover:text-white'
                  }`}
              >
                {tab}
                {isActive && (
                  <motion.div
                    layoutId="activeCredentialsTab"
                    className="absolute inset-0 bg-neutral-800 border border-white/10 rounded-full z-[-1]"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Contents Pane */}
        <div className="min-h-[400px] w-full">
          <AnimatePresence mode="wait">

            {/* 1. Education Tab */}
            {activeTab === 'Education' && (
              <motion.div
                key="education-pane"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-5xl mx-auto"
              >
                {/* Vertical timeline central line */}
                <motion.div
                  className="absolute left-4 md:left-1/2 top-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-electric-blue via-neon-purple to-transparent z-0 origin-top"
                  variants={lineVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                />

                <div className="flex flex-col gap-12 md:gap-16">
                  {educationData.map((entry) => {
                    const isLeft = entry.side === 'left';
                    const alignmentClass = isLeft
                      ? 'md:flex-row-reverse text-left md:text-right'
                      : 'md:flex-row text-left';
                    const itemVariants = isLeft ? itemLeftVariants : itemRightVariants;

                    return (
                      <div
                        key={entry.id}
                        className={`flex flex-col md:flex-row items-start md:items-center w-full z-10 relative ${alignmentClass}`}
                      >
                        {/* Content Card */}
                        <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12">
                          <motion.div
                            variants={itemVariants}
                            initial="hidden"
                            animate="visible"
                            whileHover={{
                              y: -5,
                              borderColor: entry.side === 'left' ? '#00bfff' : '#9b5de5',
                              boxShadow: entry.side === 'left' ? '0 5px 20px rgba(0,191,255,0.1)' : '0 5px 20px rgba(155,93,229,0.1)'
                            }}
                            className="p-6 rounded-2xl glassmorphism border border-glass-border clickable-card"
                          >
                            <span className={`font-space text-xs font-bold px-3 py-1 rounded-full border mb-4 inline-block ${isLeft
                              ? 'border-electric-blue/30 text-electric-blue bg-electric-blue/5'
                              : 'border-neon-purple/30 text-neon-purple bg-neon-purple/5'
                              }`}>
                              {entry.period}
                            </span>
                            <h3 className="font-syne font-bold text-xl text-white mb-1">
                              {entry.title}
                            </h3>
                            <h4 className="font-space text-sm font-semibold text-neutral-300 mb-3">
                              {entry.institution}
                            </h4>
                            <p
                              id={entry.id === 2 ? "java-description" : undefined}
                              className="text-neutral-400 font-sans text-sm leading-relaxed font-light text-left"
                            >
                              {entry.description}
                            </p>
                          </motion.div>
                        </div>

                        {/* Anchor Node Bullet */}
                        <div className="absolute left-4 md:left-1/2 top-4 md:top-auto -translate-x-1/2 w-9 h-9 rounded-full flex items-center justify-center bg-pure-black border-2 border-glass-border shadow-[0_0_15px_rgba(255,255,255,0.1)] z-20">
                          {entry.icon}
                        </div>

                        {/* Empty filler block */}
                        <div className="hidden md:block w-1/2" />
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* 2. Certificates Tab */}
            {activeTab === 'Certificates🏅' && (
              <motion.div
                key="certificates-pane"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-6xl mx-auto"
              >
                {certificatesData.map((cert, index) => {
                  const embedUrl = getEmbedLink(cert.link);
                  return (
                    <motion.div
                      key={cert.id}
                      custom={index}
                      variants={cardVariants}
                      initial="hidden"
                      animate="visible"
                      whileHover={{
                        y: -6,
                        borderColor: '#00bfff',
                        boxShadow: '0 12px 35px rgba(0,191,255,0.15)'
                      }}
                      className="glassmorphism p-5 rounded-2xl border border-glass-border flex flex-col justify-between text-left relative overflow-hidden group select-none transition-all duration-300"
                    >
                      {/* Inner background glow on hover */}
                      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-electric-blue/0 group-hover:bg-electric-blue/5 blur-xl pointer-events-none transition-all duration-500" />

                      <div className="flex flex-col h-full justify-between">
                        <div>
                          {/* Header section (Icon + Date) */}
                          <div className="flex justify-between items-center mb-3">
                            <div className="w-9 h-9 rounded-xl bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center group-hover:bg-electric-blue/20 transition-all duration-300">
                              <Award className="w-4 h-4 text-electric-blue" />
                            </div>
                            <span className="font-space text-[11px] text-neutral-500 font-medium">
                              {cert.date}
                            </span>
                          </div>

                          {/* Embed Certificate Preview (Smaller box with disabled pointer events to hide tools) */}
                          {embedUrl ? (
                            <div className="w-full h-36 rounded-xl overflow-hidden bg-neutral-950 border border-white/5 relative group/preview mb-4 select-none">
                              <iframe
                                src={embedUrl}
                                title={cert.title}
                                className="w-full h-full border-none opacity-75 group-hover/preview:opacity-100 transition-opacity duration-300 pointer-events-none"
                                allow="autoplay"
                                loading="lazy"
                              />
                              {/* Overlay block to disable clicks, drag, and popout controls inside iframe */}
                              <div className="absolute inset-0 bg-transparent z-30 cursor-default" />
                            </div>
                          ) : (
                            /* Fallback style for other links (e.g. Oracle badge) */
                            <div className="w-full h-36 rounded-xl bg-gradient-to-br from-neutral-900/60 to-neutral-950/60 border border-white/5 flex flex-col items-center justify-center relative overflow-hidden group/badge mb-4">
                              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:12px_20px]" />
                              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-electric-blue/5 blur-lg pointer-events-none" />

                              <div className="z-10 flex flex-col items-center text-center p-3">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-500/15 to-amber-500/15 border border-orange-500/25 flex items-center justify-center mb-2 shadow-[0_0_12px_rgba(245,158,11,0.05)] group-hover/badge:scale-105 transition-transform duration-300">
                                  <Award className="w-6 h-6 text-orange-400" />
                                </div>
                                <span className="font-space text-[9px] text-orange-400 tracking-wider uppercase font-bold px-2 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/20">
                                  Digital Badge
                                </span>
                              </div>
                            </div>
                          )}

                          <h3 className="font-syne font-bold text-base text-white mb-1 group-hover:text-electric-blue transition-colors duration-300 line-clamp-2">
                            {cert.title}
                          </h3>
                          <p className="font-space text-xs text-neutral-400 mb-3">
                            Issued by: <strong className="text-neutral-300">{cert.issuer}</strong>
                          </p>

                          {cert.description && (
                            <p className="text-neutral-400 font-sans text-xs leading-relaxed mb-4 line-clamp-3">
                              {cert.description}
                            </p>
                          )}
                        </div>

                        {/* Active Clickable Verification Link */}
                        {cert.link && (
                          <div className="mt-2 pt-3 border-t border-white/5 flex justify-end">
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs text-electric-blue hover:text-white transition-colors clickable font-space font-semibold"
                            >
                              View Certificate<ExternalLink size={11} className="inline animate-pulse" />
                            </a>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {/* 3. Resume Tab */}
            {activeTab === 'Resume' && (
              <motion.div
                key="resume-pane"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch"
              >
                {/* Left side Resume Preview */}
                <div className="lg:col-span-7 w-full flex flex-col justify-center">
                  <div className="w-full h-[540px] rounded-2xl overflow-hidden border border-white/10 bg-neutral-950/80 relative shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
                    {getEmbedLink(resumeLink) ? (
                      <iframe
                        src={getEmbedLink(resumeLink)}
                        title="Resume Preview"
                        className="w-full h-full border-none bg-neutral-950 opacity-90 hover:opacity-100 transition-opacity duration-300"
                        allow="autoplay"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                        <FileText className="w-16 h-16 text-neutral-500 mb-4 animate-pulse" />
                        <h4 className="font-syne font-bold text-lg text-white mb-2">Resume Preview</h4>
                        <p className="text-neutral-400 text-xs max-w-xs leading-relaxed font-space">
                          No preview available. Add your drive link at the top of the Credentials.jsx file.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right side Resume Download and Professional Summary panel */}
                <div className="lg:col-span-5 flex flex-col justify-between text-left gap-6">
                  <div>
                    <h3 className="font-syne font-bold text-2xl text-white mb-4">
                      Resume Summary
                    </h3>
                    <p className="text-neutral-400 font-sans text-sm leading-relaxed mb-6 font-light">
                      A fresher Full Stack Java Developer who builds things end-to-end — from Spring Boot REST APIs and MySQL backends to React.js frontends. IBM and Oracle certified, with a portfolio of real projects that reflect a genuine passion for backend development and clean, scalable code.
                    </p>
                  </div>

                  {/* Resume Download Card */}
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    className="p-6 rounded-2xl glassmorphism border border-glass-border text-center shadow-[0_10px_35px_rgba(0,0,0,0.5)] relative overflow-hidden select-none"
                  >
                    {/* Glowing highlight */}
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-electric-blue/10 blur-xl pointer-events-none" />

                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-6 h-6 text-neon-purple" />
                    </div>

                    <p className="text-neutral-500 font-sans text-xs mb-5 max-w-xs mx-auto leading-relaxed">
                      Download my complete professional CV summarizing academic credentials, courses, and project developments.
                    </p>

                    <a
                      href={resumeLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-electric-blue hover:bg-electric-blue/90 text-black font-space font-bold rounded-xl transition-all duration-300 hover:scale-105 clickable shadow-[0_0_12px_rgba(0,191,255,0.2)] text-xs"
                    >
                      <Download size={14} />
                      Download Resume
                    </a>
                  </motion.div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
