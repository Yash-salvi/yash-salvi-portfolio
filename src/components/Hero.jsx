import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowDown } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profileImg from '../assets/profile.jpg';

const roles = [
  "Full Stack Java Developer",
  "Software Developer",
  "Web Developer",
  "Open to Opportunities"
];

export default function Hero() {

  const resumeLink = 'https://drive.google.com/file/d/1r-Nnmi-WVAK2Prf-Z0-NptFmElsdheH4/view?usp=drive_link';

  // Typewriter state
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const canvasRef = useRef(null);

  // Spotlight Image states
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const imageContainerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!imageContainerRef.current) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  };
  // Typewriter effect
  useEffect(() => {
    let timer;
    const fullText = roles[roleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause at the end of word
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  // Particle background Canvas implementation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
        this.color = Math.random() > 0.5 ? 'rgba(0, 191, 255, 0.4)' : 'rgba(155, 93, 229, 0.4)';
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        else if (this.x < 0) this.x = canvas.width;

        if (this.y > canvas.height) this.y = 0;
        else if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
      for (let i = 0; i < Math.min(particleCount, 100); i++) {
        particles.push(new Particle());
      }
    };
    init();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Name animation variants (stagger letters)
  const nameString = "YASH SALVI";
  const nameLetters = nameString.split("");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.3
      }
    }
  };

  const letterVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };

  const handleScrollDown = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      const yOffset = -80;
      const y = aboutSection.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center bg-pure-black overflow-hidden z-10 py-20 px-6 md:px-12 grid-matrix"
    >
      {/* High-Performance Particle Canvas */}
      <canvas ref={canvasRef} id="particles-canvas" />


      {/* Decorative Blob Top-Right */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-gradient-to-br from-electric-blue/15 to-neon-purple/5 blur-[120px] pointer-events-none animate-pulse-slow" />

      {/* Decorative Blob Bottom-Left */}
      <div className="absolute -bottom-20 -left-20 w-[30vw] h-[30vw] rounded-full bg-neon-purple/10 blur-[120px] pointer-events-none animate-pulse-slow" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center z-10">

        {/* Left Content Column */}
        <div className="flex flex-col text-left justify-center order-2 lg:order-1 select-none">


          {/* Staggered Giant Name */}
          <motion.h1
            className="font-outfit font-extrabold text-3xl sm:text-7xl xl:text-8xl tracking-wide text-white mb-4 flex flex-row flex-nowrap whitespace-nowrap overflow-visible"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {"YASH SALVI".split("").map((char, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                className={char === " " ? "w-4 sm:w-8" : "hover:text-gradient transition-colors duration-200 cursor-default"}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>

          {/* Animated Typewriter Role */}
          <div className="h-10 sm:h-12 flex items-center mb-6">
            <span className="font-space text-lg sm:text-2xl text-neutral-400 font-medium">
              {' '}
              <span className="text-white font-bold border-b-2 border-electric-blue/60 pb-1 typewriter-cursor">
                {currentText}
              </span>
            </span>
          </div>

          {/* Short Bio */}
          <motion.p
            className="text-neutral-400 font-sans text-base sm:text-lg max-w-lg mb-8 leading-relaxed font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            I don't just write code — I engineer solutions. Specializing in Spring Boot backends, MySQL database design, and React.js frontends, I build full-stack applications that are clean, scalable, and production-ready from day one.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-row flex-wrap gap-4 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                const projects = document.getElementById('projects');
                if (projects) {
                  const y = projects.getBoundingClientRect().top + window.scrollY - 80;
                  window.scrollTo({ top: y, behavior: 'smooth' });
                }
              }}
              className="px-8 py-3.5 bg-electric-blue hover:bg-electric-blue/90 text-black font-space font-bold rounded-lg shadow-[0_0_20px_rgba(0,191,255,0.4)] transition-all duration-300 hover:scale-105 clickable text-center"
            >
              View My Work
            </a>
            <a
              href={resumeLink}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3.5 border border-white hover:border-electric-blue hover:text-electric-blue text-white font-space font-bold rounded-lg transition-all duration-300 hover:scale-105 clickable text-center"
            >
              Download CV
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.6 }}
          >
            <a
              href="https://github.com/Yash-salvi"
              target="_blank"
              rel="noreferrer"
              className="text-neutral-400 hover:text-electric-blue transition-all duration-300 hover:scale-110 clickable p-2 rounded-full hover:bg-electric-blue/10 hover:shadow-[0_0_15px_rgba(0,191,255,0.2)]"
            >
              <FaGithub size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/yash-salvi-0b2aa7256/"
              target="_blank"
              rel="noreferrer"
              className="text-neutral-400 hover:text-neon-purple transition-all duration-300 hover:scale-110 clickable p-2 rounded-full hover:bg-neon-purple/10 hover:shadow-[0_0_15px_rgba(155,93,229,0.2)]"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="mailto:salviyash222@gmail.com"
              className="text-neutral-400 hover:text-white transition-all duration-300 hover:scale-110 clickable p-2 rounded-full hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              <Mail size={22} />
            </a>
          </motion.div>
        </div>

        {/* Right Interactive Image Column */}
        <div className="flex justify-center items-center order-1 lg:order-2">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">

            {/* Glowing background halo */}
            <div className="absolute w-[80%] h-[80%] rounded-full bg-gradient-to-tr from-electric-blue to-neon-purple opacity-20 blur-3xl" />

            {/* Orbiting Rotating Dashed Ring 1 */}
            <div className="absolute inset-0 rounded-full photo-ring pointer-events-none" />

            {/* Orbiting Rotating Dashed Ring 2 (reverse) */}
            <div className="absolute inset-4 rounded-full photo-ring-reverse pointer-events-none" />

            {/* Glowing Image Mask Frame */}
            <motion.div
              className="w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-white/20 p-2 z-10 glassmorphism shadow-[0_0_40px_rgba(0,191,255,0.15)] clickable"
              whileHover={{
                scale: 1.05,
                borderColor: '#00bfff',
                boxShadow: '0 0 30px rgba(0, 191, 255, 0.4)'
              }}
              transition={{ duration: 0.3 }}
            >
              <div
                ref={imageContainerRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="w-full h-full rounded-full overflow-hidden bg-neutral-900 select-none relative pointer-events-auto cursor-crosshair"
              >
                {/* Grayscale background image */}
                <img
                  src={profileImg}
                  alt="Yash Salvi avatar (grayscale)"
                  className="absolute inset-0 w-full h-full object-cover grayscale"
                />

                {/* Color foreground image (revealed by circular spotlight path) */}
                <img
                  src={profileImg}
                  alt="Yash Salvi avatar (color)"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-out"
                  style={{
                    clipPath: isHovered
                      ? `circle(70px at ${mousePos.x}px ${mousePos.y}px)`
                      : 'circle(0px at 0px 0px)',
                    WebkitClipPath: isHovered
                      ? `circle(70px at ${mousePos.x}px ${mousePos.y}px)`
                      : 'circle(0px at 0px 0px)'
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>

      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 flex flex-col items-center gap-1 cursor-pointer select-none clickable z-10"
        onClick={handleScrollDown}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 2, duration: 0.5 },
          y: { repeat: Infinity, duration: 1.8, ease: "easeInOut" }
        }}
      >
        <span className="font-space text-xs tracking-[0.2em] text-neutral-500 uppercase">Scroll Down</span>
        <ArrowDown size={14} className="text-electric-blue" />
      </motion.div>
    </section>
  );
}
