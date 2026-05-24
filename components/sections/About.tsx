import { motion } from 'motion/react';
import ScrollReveal from '../ui/ScrollReveal';
import GradientText from '../ui/GradientText';

const skills = ['Problem Solver', 'Detail Oriented', 'Fast Learner', 'Team Player', 'Creative Thinker'];

const stats = [
  { label: 'Projects', value: '3+' },
  { label: 'Roles', value: '2' },
  { label: 'Goal', value: 'Excellence' },
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
          {/* Left Column - Avatar & Stats */}
          <ScrollReveal className="lg:col-span-2">
            <div className="relative">
              {/* Abstract Geometric Avatar */}
              <motion.div
                className="relative w-full aspect-square max-w-md mx-auto"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  {/* Background circle */}
                  <motion.circle
                    cx="200"
                    cy="200"
                    r="180"
                    fill="url(#grad1)"
                    opacity="0.1"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: 'center' }}
                  />
                  
                  {/* Abstract face shapes */}
                  <motion.path
                    d="M200 100 L280 150 L260 240 L200 280 L140 240 L120 150 Z"
                    fill="url(#grad2)"
                    opacity="0.3"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    style={{ transformOrigin: 'center' }}
                  />
                  
                  <motion.circle
                    cx="170"
                    cy="180"
                    r="15"
                    fill="#00F5FF"
                    opacity="0.6"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  />
                  
                  <motion.circle
                    cx="230"
                    cy="180"
                    r="15"
                    fill="#8B5CF6"
                    opacity="0.6"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
                  />
                  
                  <motion.path
                    d="M160 240 Q200 260 240 240"
                    stroke="#00F5FF"
                    strokeWidth="3"
                    fill="none"
                    opacity="0.5"
                    animate={{ pathLength: [0, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  
                  {/* Outer rings */}
                  <motion.circle
                    cx="200"
                    cy="200"
                    r="190"
                    fill="none"
                    stroke="url(#grad3)"
                    strokeWidth="2"
                    opacity="0.3"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: 'center' }}
                  />
                  
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00F5FF" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#00F5FF" />
                    </linearGradient>
                    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00F5FF" />
                      <stop offset="50%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#00F5FF" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>

              {/* Floating Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="text-center p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
                  >
                    <div className="text-2xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                      <GradientText>{stat.value}</GradientText>
                    </div>
                    <div className="text-xs font-mono text-white/60 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column - Content */}
          <ScrollReveal className="lg:col-span-3" delay={0.2}>
            <div className="space-y-6">
              <div className="font-mono text-sm text-[#00F5FF] tracking-wider">001 — ABOUT ME</div>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                Developer by Logic,{' '}
                <GradientText>Creator by Soul</GradientText>
              </h2>

              <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl">
                I build fast, scalable digital products with Next.js and Node.js by day — and craft 
                scroll-stopping content through design and video by night. Based in Sri Lanka. Driven by 
                clean code, beautiful UI, and storytelling that hits.
              </p>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-3 pt-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 rounded-full border border-white/20 bg-white/5 text-sm font-mono backdrop-blur-sm hover:border-[#00F5FF] hover:text-[#00F5FF] transition-all"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
