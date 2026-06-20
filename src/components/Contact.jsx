import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', emailOrPhone: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.emailOrPhone || !formData.message) return;

    setStatus('loading');

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      // Fallback/Simulation if no Access Key is configured
      console.warn(
        "Web3Forms Access Key is missing. Please create a .env file with VITE_WEB3FORMS_ACCESS_KEY=your_key in the portfolio directory to send real emails."
      );
      setTimeout(() => {
        setStatus('success');
        setFormData({ name: '', emailOrPhone: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      }, 2000);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.emailOrPhone,
          subject: `Portfolio Message from ${formData.name}`,
          message: formData.message
        })
      });

      const data = await response.json();
      if (data.success) {
        setStatus('success');
        setFormData({ name: '', emailOrPhone: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        console.error('Web3Forms submission failed:', data);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (error) {
      console.error('Error submitting to Web3Forms:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const socials = [
    { icon: <FaGithub size={20} />, url: 'https://github.com/Yash-salvi', label: 'GitHub' },
    { icon: <FaLinkedin size={20} />, url: 'https://www.linkedin.com/in/yash-salvi-0b2aa7256/', label: 'LinkedIn' },
    { icon: <FaEnvelope size={20} />, url: 'mailto:salviyash222@gmail.com', label: 'Email' },
    { icon: <FaWhatsapp size={20} />, url: 'https://wa.me/919130143709', label: 'WhatsApp' },
    { icon: <FaInstagram size={20} />, url: 'https://instagram.com/yashsalviii', label: 'Instagram' }
  ];

  return (
    <section
      id="contact"
      className="relative w-full py-16 md:py-20 px-6 md:px-12 bg-pure-black border-b border-glass-border overflow-hidden flex flex-col justify-center lg:min-h-[85vh] xl:min-h-[90vh]"
    >
      {/* Subtle radial glow background matching the screenshot style */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10 relative flex flex-col items-center">

        {/* Top Header Title */}
        <motion.h2
          className="font-syne font-extrabold text-3xl sm:text-5xl text-electric-blue tracking-tight mb-4 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Let's Connect 🤝
        </motion.h2>

        {/* Social Active Icons - Centered below Title */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {socials.map((social, index) => (
            <motion.a
              key={index}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              whileHover={{
                scale: 1.15,
                borderColor: '#00bfff',
                boxShadow: '0 0 20px rgba(0, 191, 255, 0.8)'
              }}
              className="w-12 h-12 rounded-full flex items-center justify-center bg-black border border-electric-blue/30 text-white shadow-[0_0_12px_rgba(0, 191, 255, 0.4)] transition-all duration-300 clickable"
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Bottom Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">

          {/* Left Column: Subtitle Information */}
          <motion.div
            className="text-left flex flex-col justify-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-neutral-300 font-sans text-base sm:text-lg lg:text-xl leading-relaxed font-light max-w-md">
              I'm actively looking for my first developer role and excited to collaborate
              on meaningful projects. Whether it's a job, freelance opportunity, or just a
              conversation about tech — my inbox is always open. Feel free to send a message!
            </p>
          </motion.div>

          {/* Right Column: Form Container */}
          <motion.div
            className="w-full glassmorphism p-6 sm:p-8 rounded-xl border border-glass-border shadow-[0_4px_25px_rgba(0,0,0,0.5)]"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">

              {/* Name Input */}
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Your Name"
                className="w-full px-4 py-3 bg-neutral-900/60 border border-white/5 rounded-lg font-sans text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition-all duration-300 clickable"
              />

              {/* Email/Phone Input */}
              <input
                type="text"
                name="emailOrPhone"
                value={formData.emailOrPhone}
                onChange={handleInputChange}
                required
                placeholder="Your Email or Phone"
                className="w-full px-4 py-3 bg-neutral-900/60 border border-white/5 rounded-lg font-sans text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition-all duration-300 clickable"
              />

              {/* Message Textarea */}
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleInputChange}
                required
                placeholder="Your Message..."
                className="w-full px-4 py-3 bg-neutral-900/60 border border-white/5 rounded-lg font-sans text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition-all duration-300 resize-none clickable"
              />

              {/* Cyan Send Button */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-3.5 bg-gradient-to-r from-electric-blue to-cyan-400 hover:from-cyan-400 hover:to-electric-blue text-black font-space font-extrabold text-sm sm:text-base rounded-lg transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(0,191,255,0.7)] flex items-center justify-center gap-2 clickable focus:outline-none disabled:opacity-50 mt-1"
              >
                {status === 'loading' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : status === 'success' ? (
                  'Message Sent successfully! 🎉'
                ) : status === 'error' ? (
                  'Something went wrong. Try again! ❌'
                ) : (
                  <>
                    🚀 Send Message
                  </>
                )}
              </button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
