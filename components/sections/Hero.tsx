import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IconChevronDown, IconDownload, IconBriefcase } from '@tabler/icons-react';
import MagneticButton from '../ui/MagneticButton';

const titles = [
  'Software Engineer',
  'Next.js Developer',
  'Content Creator',
  'UI Visionary',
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
      {/* Animated Background Orbs */}
      <motion.div
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full opacity-20 blur-[120px]"
        style={{ background: '#00F5FF' }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
        style={{ background: '#8B5CF6' }}
        animate={{
          x: [0, -30, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Available Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-green-400"
            style={{ boxShadow: '0 0 10px rgba(74, 222, 128, 0.8)' }}
          />
          <span className="text-xs font-mono text-white/80">available for work</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          NADIL DE SILVA
        </motion.h1>

        {/* Rotating Subtitle */}
        <div className="h-16 mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTitle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-xl md:text-3xl font-mono text-white/60"
            >
              {titles[currentTitle]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <MagneticButton
            className="group px-8 py-4 rounded-full bg-[#00F5FF] text-[#050508] font-bold font-mono flex items-center gap-2 transition-all"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <IconBriefcase size={20} />
            View My Work
            <motion.span
              className="inline-block"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </MagneticButton>

          <MagneticButton
            className="group px-8 py-4 rounded-full border border-white/20 text-white font-bold font-mono flex items-center gap-2 hover:border-[#8B5CF6] transition-all"
            onClick={() => window.open('#', '_blank')}
          >
            <IconDownload size={20} />
            Download CV
          </MagneticButton>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-white/40">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <IconChevronDown className="text-white/40" size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
