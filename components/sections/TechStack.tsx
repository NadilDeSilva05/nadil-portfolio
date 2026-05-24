import { motion } from 'motion/react';

const devStack = [
  'Next.js',
  'React.js',
  'Node.js',
  'React Native',
  'Flutter',
  'JavaScript',
  'Dart',
  'MongoDB',
  'Firebase',
  'Backend APIs',
];

const toolsStack = [
  'GitHub',
  'Bitbucket',
  'Sourcetree',
  'Jira',
  'Google Play Store',
  'Agile/Scrum',
  'SEO Optimisation',
  'Cross-platform Apps',
];

interface TickerProps {
  items: string[];
  direction?: 'left' | 'right';
}

function Ticker({ items, direction = 'left' }: TickerProps) {
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden py-4">
      <motion.div
        className="flex gap-6"
        animate={{
          x: direction === 'left' ? ['0%', '-33.333%'] : ['-33.333%', '0%'],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {duplicatedItems.map((item, index) => (
          <motion.div
            key={`${item}-${index}`}
            className="flex-shrink-0 px-6 py-3 rounded-full border border-[#00F5FF]/30 bg-white/5 backdrop-blur-sm font-mono text-sm whitespace-nowrap hover:border-[#00F5FF] hover:bg-white/10 transition-all cursor-pointer"
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 20px rgba(0, 245, 255, 0.3)',
            }}
          >
            {item}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="py-32 px-6 bg-black/30 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00F5FF]/5 to-transparent" />
      
      <div className="relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            TECH STACK
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-mono text-white/60"
          >
            Tools & technologies I work with
          </motion.p>
        </div>

        <div className="space-y-6">
          {/* Dev Stack - Left to Right */}
          <div>
            <div className="font-mono text-xs text-[#00F5FF] mb-2 px-6">DEVELOPMENT</div>
            <Ticker items={devStack} direction="left" />
          </div>

          {/* Creative Stack - Right to Left */}
          <div>
            <div className="font-mono text-xs text-[#8B5CF6] mb-2 px-6">CREATIVE</div>
            <Ticker items={toolsStack} direction="right" />
          </div>
        </div>
      </div>
    </section>
  );
}
