import { ReactNode } from 'react';

interface GradientTextProps {
  children: ReactNode;
  className?: string;
}

export default function GradientText({ children, className = '' }: GradientTextProps) {
  return (
    <span
      className={`bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6] bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
}
