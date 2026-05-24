import { motion } from 'motion/react';
import { IconArrowRight, IconExternalLink } from '@tabler/icons-react';
import ScrollReveal from '../ui/ScrollReveal';
import GlassCard from '../ui/GlassCard';

const projects = [
  {
    name: 'SmartFootball',
    subtitle: 'Football Analytics Platform',
    description:
      'A role-based football management and analytics platform connecting federations, clubs, coaches, players, referees, and IoT performance data.',
    tech: ['Next.js', 'React', 'Firebase', 'MUI', 'Redux', 'ESP32 IoT'],
    status: 'Featured',
    gradient: 'from-cyan-500/20 to-blue-500/20',
    link: 'https://github.com/NadilDeSilva05/SmartFootball',
    highlights: [
      'Role-based dashboards for federation admins, clubs, coaches, players, and referees.',
      'League, match scheduling, standings, and approval workflows.',
      'Live coach dashboards with real-time metrics and injury-risk alerts.',
      'QR-based player verification and digital player ID cards.',
    ],
  },
  {
    name: 'FUELTRIX',
    subtitle: 'Fuel Management Mobile App',
    description:
      'A React Native mobile app for drivers and pump assistants to manage fuel requests, approvals, QR scans, maps, and transaction history.',
    tech: ['React Native', 'Expo', 'Firebase', 'Redux', 'Maps', 'Barcode Scanner'],
    status: 'Mobile',
    gradient: 'from-purple-500/20 to-pink-500/20',
    link: 'https://github.com/NadilDeSilva05/FUELTRIX',
    highlights: [
      'Separate driver and pump assistant flows with Firebase authentication.',
      'Fuel request tracking, usage charts, and approved fuel shed locations.',
      'QR code scanning for vehicles and fuel transaction logging.',
      'Complaint handling and emergency contact features.',
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-16">
            <div className="font-mono text-sm text-[#00F5FF] tracking-wider mb-4">003 - PROJECTS</div>
            <h2 className="text-4xl md:text-6xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
              Selected Works
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={project.name} delay={0.1 * index}>
              <GlassCard className="group relative overflow-hidden h-full min-h-[520px] p-6 md:p-8 flex flex-col justify-between">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-50 group-hover:opacity-70 transition-opacity`} />

                <div className="relative z-10 space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-mono text-[#00F5FF] mb-2">{project.subtitle}</p>
                      <h3 className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                        {project.name}
                      </h3>
                      <p className="text-white/70 text-sm md:text-base leading-relaxed">{project.description}</p>
                    </div>

                    <span className="px-3 py-1 rounded-full text-xs font-mono whitespace-nowrap bg-green-500/20 text-green-400 border border-green-500/30">
                      {project.status}
                    </span>
                  </div>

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

                  <ul className="space-y-3 pt-2">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm text-white/65 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#00F5FF]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 mt-8 inline-flex w-fit items-center gap-2 text-white font-bold font-mono hover:text-[#00F5FF] transition-colors"
                  whileHover={{ x: 4 }}
                >
                  View on GitHub
                  <IconExternalLink size={20} />
                </motion.a>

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
