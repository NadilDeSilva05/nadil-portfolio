import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IconBrandGithub, IconBrandLinkedin, IconBriefcase, IconChevronDown, IconMail, IconMapPin } from '@tabler/icons-react';
import MagneticButton from '../ui/MagneticButton';

const titles = [
  'Associate Software Engineer',
  'Next.js & Node.js Developer',
  'React Native App Builder',
  'Engineer. Footballer. Dancer. Creator.',
];

export default function Hero() {
  const [currentTitle, setCurrentTitle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitle((prev) => (prev + 1) % titles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full opacity-20 blur-[120px]"
        style={{ background: '#00F5FF' }}
        animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
        style={{ background: '#8B5CF6' }}
        animate={{ x: [0, -30, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex flex-wrap items-center justify-center gap-3 mb-8 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono text-white/80">
            <IconMapPin size={14} className="text-[#00F5FF]" />
            Matara, Sri Lanka
          </span>
          <span className="h-1 w-1 rounded-full bg-white/30" />
          <span className="text-xs font-mono text-white/80">available for work</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-mono text-sm md:text-base text-[#00F5FF] mb-4"
        >
          Engineer. Footballer. Dancer. Creator.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-5xl md:text-8xl lg:text-9xl font-bold mb-6"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          NADIL DE SILVA
        </motion.h1>

        <div className="h-16 mb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTitle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-lg md:text-3xl font-mono text-white/70"
            >
              {titles[currentTitle]}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="max-w-3xl mx-auto text-base md:text-xl text-white/65 leading-relaxed mb-10"
        >
          Associate Software Engineer building efficient web and mobile applications with Next.js,
          Node.js, React Native, Firebase, and MongoDB.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <MagneticButton
            className="group px-8 py-4 rounded-full bg-[#00F5FF] text-[#050508] font-bold font-mono flex items-center gap-2 transition-all"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <IconBriefcase size={20} />
            View Projects
            <span className="inline-block transition-transform group-hover:translate-x-1">-&gt;</span>
          </MagneticButton>

          <MagneticButton
            className="group px-8 py-4 rounded-full border border-white/20 text-white font-bold font-mono flex items-center gap-2 hover:border-[#8B5CF6] transition-all"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <IconMail size={20} />
            Contact Me
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex items-center justify-center gap-4 mb-14"
        >
          <a
            href="https://github.com/NadilDeSilva05"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#00F5FF] hover:text-[#00F5FF] transition-colors"
            aria-label="GitHub profile"
          >
            <IconBrandGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/nadil-de-silva-b4b4b8296"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#00F5FF] hover:text-[#00F5FF] transition-colors"
            aria-label="LinkedIn profile"
          >
            <IconBrandLinkedin size={22} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-white/40">Scroll to explore</span>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <IconChevronDown className="text-white/40" size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
