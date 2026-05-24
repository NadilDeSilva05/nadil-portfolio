import { motion } from 'motion/react';
import { IconBallFootball, IconMusic, IconPlayerPlay, IconTrophy } from '@tabler/icons-react';
import ScrollReveal from '../ui/ScrollReveal';
import GradientText from '../ui/GradientText';

const personalHighlights = [
  {
    icon: IconBallFootball,
    title: 'Professional Football Player',
    description: 'Matara City Football Club player and Dialog Champions League 2022 champion.',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: IconTrophy,
    title: 'District Youth Representative',
    description: 'Represented Matara District Youth U29 Football Team at National Youth Games 2023 and 2024.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: IconMusic,
    title: 'Traditional Ves Dancer & Drummer',
    description: 'Performed with the Rahula College Dancing Group, bringing rhythm and discipline into creative work.',
    color: 'from-purple-500 to-violet-500',
  },
];

const creativePrinciples = [
  'Discipline from sport',
  'Rhythm from performance',
  'Focus from engineering',
  'Team-first mindset',
];

export default function ContentCreation() {
  return (
    <section id="content" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-16 text-center">
            <div className="font-mono text-sm text-[#00F5FF] tracking-wider mb-4">004 - BEYOND THE CODE</div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              The Human Side Of <GradientText>My Craft</GradientText>
            </h2>
            <p className="text-white/70 text-lg max-w-3xl mx-auto">
              Football, traditional dance, and drumming shape how I build software: with discipline,
              timing, teamwork, and creative energy.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {personalHighlights.map((item, index) => (
            <ScrollReveal key={item.title} delay={0.15 * index}>
              <motion.div
                className={`relative min-h-[320px] rounded-2xl bg-gradient-to-br ${item.color} p-6 overflow-hidden group`}
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 0 35px rgba(0, 245, 255, 0.25)',
                }}
              >
                <div className="absolute inset-0 bg-black/35" />
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/20" />
                <div className="absolute -bottom-12 left-8 h-32 w-32 rounded-full border border-white/15" />

                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="h-14 w-14 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center">
                      <item.icon className="text-white" size={28} />
                    </div>
                    <motion.div
                      className="h-12 w-12 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.15 }}
                    >
                      <IconPlayerPlay className="text-white" size={20} fill="white" />
                    </motion.div>
                  </div>

                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {item.title}
                    </h3>
                    <p className="text-white/80 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {creativePrinciples.map((principle, index) => (
                <motion.div
                  key={principle}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="rounded-xl border border-white/10 bg-black/20 px-4 py-5 text-center font-mono text-sm text-white/70"
                >
                  {principle}
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
