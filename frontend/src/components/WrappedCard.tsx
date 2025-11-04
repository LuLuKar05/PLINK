import type { ReactNode } from 'react';

interface WrappedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function WrappedCard({ children, className = '', delay = 0 }: WrappedCardProps) {
  return (
    <div
      className={`bg-steam-secondary rounded-lg shadow-xl p-8 transform transition-all duration-500 hover:scale-105 ${className}`}
      style={{
        animation: `fadeInUp 0.6s ease-out ${delay}s both`,
      }}
    >
      {children}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
