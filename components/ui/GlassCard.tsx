import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <motion.div
      className={`backdrop-blur-md bg-white/[0.04] border border-white/10 rounded-2xl ${className}`}
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
        boxShadow: '0 0 30px rgba(0, 245, 255, 0.05)',
      }}
      whileHover={hover ? {
        y: -8,
        boxShadow: '0 0 40px rgba(0, 245, 255, 0.15)',
        borderColor: 'rgba(0, 245, 255, 0.3)',
      } : undefined}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
