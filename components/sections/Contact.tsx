import { useState } from 'react';
import { motion } from 'motion/react';
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconCheck,
  IconCopy,
  IconMail,
  IconMapPin,
  IconPhone,
} from '@tabler/icons-react';
import ScrollReveal from '../ui/ScrollReveal';
import GradientText from '../ui/GradientText';

const email = 'nadildesilva1@gmail.com';

const socials = [
  { icon: IconBrandGithub, name: 'GitHub', link: 'https://github.com/NadilDeSilva05' },
  { icon: IconBrandLinkedin, name: 'LinkedIn', link: 'https://www.linkedin.com/in/nadil-de-silva-b4b4b8296' },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00F5FF] opacity-10 blur-[150px] rounded-full" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <ScrollReveal>
          <motion.h2
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            LET&apos;S BUILD
            <br />
            <GradientText>SOMETHING GREAT.</GradientText>
          </motion.h2>

          <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto">
            Open to software engineering opportunities, product work, and teams that care about reliable execution.
          </p>

          <motion.button
            className="inline-flex items-center gap-3 mb-8 group cursor-pointer"
            onClick={copyEmail}
            whileHover={{ scale: 1.03 }}
          >
            <span className="text-xl md:text-4xl font-bold font-mono relative break-all">
              {email}
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6]"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
                style={{ transformOrigin: 'left' }}
              />
            </span>
            <span className="p-2 rounded-full bg-white/5 border border-white/10">
              {copied ? (
                <IconCheck className="text-green-400" size={20} />
              ) : (
                <IconCopy className="text-white/60 group-hover:text-[#00F5FF] transition-colors" size={20} />
              )}
            </span>
          </motion.button>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-14 text-sm font-mono text-white/70">
            <a href={`mailto:${email}`} className="inline-flex items-center gap-2 hover:text-[#00F5FF] transition-colors">
              <IconMail size={18} />
              Email
            </a>
            <a href="tel:+94786068678" className="inline-flex items-center gap-2 hover:text-[#00F5FF] transition-colors">
              <IconPhone size={18} />
              +94 78 6068678
            </a>
            <span className="inline-flex items-center gap-2">
              <IconMapPin size={18} />
              Matara, Sri Lanka
            </span>
          </div>

          <div className="flex items-center justify-center gap-4 mb-16">
            {socials.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm flex items-center justify-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  scale: 1.1,
                  borderColor: 'rgba(0, 245, 255, 0.5)',
                  boxShadow: '0 0 20px rgba(0, 245, 255, 0.3)',
                }}
              >
                <social.icon
                  className="text-white/60 group-hover:text-[#00F5FF] transition-colors"
                  size={24}
                />
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-green-400"
              style={{ boxShadow: '0 0 10px rgba(74, 222, 128, 0.8)' }}
            />
            <span className="text-sm font-mono text-white/80">
              Currently open to freelance and full-time opportunities
            </span>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
