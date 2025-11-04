import { useEffect, useState } from 'react';

interface StatCounterProps {
  value: number;
  label: string;
  suffix?: string;
  duration?: number;
}

export default function StatCounter({ value, label, suffix = '', duration = 2000 }: StatCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [value, duration]);

  return (
    <div className="text-center">
      <div className="text-5xl font-bold text-steam-accent mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-steam-text/80 text-lg">{label}</div>
    </div>
  );
}
