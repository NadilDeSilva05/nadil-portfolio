import { motion } from 'motion/react';
import { IconBallFootball, IconCode, IconMusic, IconTrophy } from '@tabler/icons-react';
import ScrollReveal from '../ui/ScrollReveal';
import GradientText from '../ui/GradientText';

const strengths = ['Problem Solver', 'Team Work', 'Time Management', 'Leadership', 'Effective Communication'];

const stats = [
  { label: 'Current Role', value: 'ASE' },
  { label: 'NIBM GPA', value: '4.0' },
  { label: 'Play Store', value: 'Published' },
];

const highlights = [
  {
    icon: IconCode,
    title: 'Product Engineer',
    text: 'Builds SEO-focused web apps, backend APIs, and mobile experiences for real users.',
  },
  {
    icon: IconBallFootball,
    title: 'Professional Footballer',
    text: 'Matara City FC player and Dialog Champions League 2022 champion.',
  },
  {
    icon: IconMusic,
    title: 'Ves Dancer & Drummer',
    text: 'Traditional performer from Rahula College Dancing Group.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
          <ScrollReveal className="lg:col-span-2">
            <div className="relative">
              <motion.div
                className="relative w-full aspect-square max-w-md mx-auto rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 overflow-hidden"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F5FF]/15 via-transparent to-[#8B5CF6]/20" />
                <div className="relative h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono text-xs text-white/50">
                    <span>NDS_PROFILE</span>
                    <span>Matara</span>
                  </div>

                  <div>
                    <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-[#00F5FF] text-[#050508] mb-6">
                      <IconTrophy size={40} />
                    </div>
                    <h3 className="text-4xl font-bold leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
                      Engineer with match-day discipline.
                    </h3>
                  </div>

                  <p className="text-sm text-white/60 leading-relaxed">
                    Software engineering, football, and traditional performance shape the way I work:
                    focused, expressive, and team-first.
                  </p>
                </div>
              </motion.div>

              <div className="grid grid-cols-3 gap-4 mt-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="text-center p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
                  >
                    <div className="text-xl md:text-2xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                      <GradientText>{stat.value}</GradientText>
                    </div>
                    <div className="text-xs font-mono text-white/60 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-3" delay={0.2}>
            <div className="space-y-8">
              <div>
                <div className="font-mono text-sm text-[#00F5FF] tracking-wider mb-4">001 - ABOUT ME</div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                  Building reliable products with <GradientText>curiosity and craft.</GradientText>
                </h2>
              </div>

              <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-3xl">
                Associate Software Engineer with software development skills and strong problem-solving
                ability. I am passionate about building efficient applications, learning new
                technologies, and contributing to team success.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                  >
                    <item.icon className="text-[#00F5FF] mb-4" size={26} />
                    <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed">{item.text}</p>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {strengths.map((skill, index) => (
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
