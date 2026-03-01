import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface ParticleToLetterProps {
  text: string;
  onComplete: () => void;
  durationMs?: number;
  particleCount?: number;
}

export default function ParticleToLetter({ 
  text, 
  onComplete, 
  durationMs = 900, 
  particleCount = 160 
}: ParticleToLetterProps) {
  const [revealed, setRevealed] = useState(false);
  const [particles] = useState(() => 
    Array.from({ length: particleCount }, () => ({
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
    }))
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealed(true);
      setTimeout(onComplete, durationMs);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-[60px] flex items-center justify-center" role="status" aria-live="polite">
      {!revealed && (
        <div className="absolute inset-0">
          {particles.slice(0, 20).map((p, i) => (
            <motion.div
              key={i}
              initial={{ x: p.x, y: p.y, opacity: 1, scale: 1 }}
              animate={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              transition={{ duration: durationMs / 1000, ease: 'easeOut' }}
              className="absolute w-1 h-1 bg-pink-400 rounded-full"
              style={{ left: '50%', top: '50%' }}
            />
          ))}
        </div>
      )}
      <motion.p
        initial={{ opacity: 0, scale: 0.8 }}
        animate={revealed ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.4 }}
        className="text-center relative z-10"
      >
        {text}
      </motion.p>
    </div>
  );
}
