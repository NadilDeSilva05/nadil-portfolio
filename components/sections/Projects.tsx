import { motion } from 'motion/react';
import { IconArrowRight, IconExternalLink } from '@tabler/icons-react';
import ScrollReveal from '../ui/ScrollReveal';
import GlassCard from '../ui/GlassCard';

const projects = [
  {
    name: 'ShopFlow',
    description: 'Full-stack e-commerce platform with real-time inventory',
    tech: ['Next.js', 'Node.js', 'MongoDB'],
    status: 'Live',
    gradient: 'from-cyan-500/20 to-blue-500/20',
    link: '#',
  },
  {
    name: 'TrackMate',
    description: 'Cross-platform fitness tracking mobile application',
    tech: ['React Native', 'Firebase'],
    status: 'Live',
    gradient: 'from-purple-500/20 to-pink-500/20',
    link: '#',
  },
  {
    name: 'StudioPost',
    description: 'Social media content scheduling and analytics tool',
    tech: ['Next.js', 'Firebase'],
    status: 'In Progress',
    gradient: 'from-green-500/20 to-emerald-500/20',
    link: '#',
  },
  {
    name: 'DevBoard',
    description: 'Developer productivity dashboard with GitHub integration',
    tech: ['Next.js', 'MongoDB'],
    status: 'Live',
    gradient: 'from-orange-500/20 to-red-500/20',
    link: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-16">
            <div className="font-mono text-sm text-[#00F5FF] tracking-wider mb-4">002 — PROJECTS</div>
            <h2 className="text-4xl md:text-6xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
              Selected Works
            </h2>
          </div>
        </ScrollReveal>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.name}
              delay={0.1 * index}
              className={index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}
            >
              <GlassCard className="group relative overflow-hidden h-full min-h-[300px] p-6 flex flex-col justify-between">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-50 group-hover:opacity-70 transition-opacity`} />

                {/* Content */}
                <div className="relative z-10 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                        {project.name}
                      </h3>
                      <p className="text-white/70 text-sm md:text-base">{project.description}</p>
                    </div>
                    
                    {/* Status Badge */}
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-mono whitespace-nowrap ${
                        project.status === 'Live'
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-[#00F5FF]/90 to-[#8B5CF6]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.a
                    href={project.link}
                    className="flex items-center gap-2 text-white font-bold font-mono text-lg"
                    whileHover={{ scale: 1.1 }}
                  >
                    View Project
                    <IconExternalLink size={20} />
                  </motion.a>
                </motion.div>

                {/* Corner Arrow */}
                <motion.div
                  className="absolute bottom-4 right-4 z-10"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <IconArrowRight className="text-white/40 group-hover:text-white transition-colors" size={24} />
                </motion.div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
