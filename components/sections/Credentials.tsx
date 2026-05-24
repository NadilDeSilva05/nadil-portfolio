import { IconBriefcase, IconCalendar, IconSchool } from '@tabler/icons-react';
import ScrollReveal from '../ui/ScrollReveal';
import GradientText from '../ui/GradientText';
import GlassCard from '../ui/GlassCard';

const experience = [
  {
    role: 'Associate Software Engineer',
    company: 'Visio Innovation',
    period: 'November 2024 - May 2026',
    points: [
      'Developed web applications using Next.js with SEO optimisation and backend APIs with Node.js.',
      'Built cross-platform mobile apps using React Native and independently published an app to Google Play Store.',
      'Managed source control via GitHub and Bitbucket, with task tracking in Jira.',
    ],
  },
  {
    role: 'Intern Software Engineer',
    company: 'Visio Innovation',
    period: 'May 2024 - November 2024',
    points: [
      'Assisted in building web interfaces with Next.js and mobile apps with React Native.',
      'Worked with GitHub, Bitbucket, Sourcetree, and Jira inside an Agile team workflow.',
    ],
  },
];

const education = [
  {
    title: 'BSc (Hons) in Software Engineering',
    place: 'University of Bedfordshire (SLIIT City Uni)',
    period: '2025 - 2026',
    detail: 'Ongoing',
  },
  {
    title: 'Higher National Diploma in Software Engineering',
    place: 'NIBM (National Institute of Business Management)',
    period: '2023 - 2024',
    detail: 'GPA 3.9',
  },
  {
    title: 'Diploma in Software Engineering',
    place: 'NIBM (National Institute of Business Management)',
    period: '2022 - 2023',
    detail: 'GPA 4.0',
  },
];

export default function Credentials() {
  return (
    <section id="credentials" className="py-32 px-6 bg-black/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#8B5CF6]/5 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-16">
            <div className="font-mono text-sm text-[#00F5FF] tracking-wider mb-4">002 - EXPERIENCE & EDUCATION</div>
            <h2 className="text-4xl md:text-6xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
              Proven practice, <GradientText>steady growth.</GradientText>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-6">
            {experience.map((item, index) => (
              <ScrollReveal key={item.role} delay={index * 0.1}>
                <GlassCard className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00F5FF] mb-3">
                        <IconBriefcase size={16} />
                        WORK EXPERIENCE
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                        {item.role}
                      </h3>
                      <p className="text-white/60 mt-1">{item.company}</p>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono text-white/70">
                      <IconCalendar size={15} />
                      {item.period}
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm md:text-base text-white/70 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#00F5FF]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>

          <div className="lg:col-span-2 space-y-5">
            {education.map((item, index) => (
              <ScrollReveal key={item.title} delay={0.2 + index * 0.1}>
                <GlassCard className="p-6">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#8B5CF6] mb-4">
                    <IconSchool size={16} />
                    EDUCATION
                  </div>
                  <h3 className="text-xl font-bold leading-snug" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/60 mt-2 leading-relaxed">{item.place}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-5">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-white/70">
                      {item.period}
                    </span>
                    <span className="rounded-full border border-[#00F5FF]/30 bg-[#00F5FF]/10 px-3 py-1 text-xs font-mono text-[#00F5FF]">
                      {item.detail}
                    </span>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
