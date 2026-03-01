import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface TileFlipProps {
  text: string;
  onComplete: () => void;
  durationMs?: number;
  stagger?: number;
}

export default function TileFlip({ text, onComplete, durationMs = 700, stagger = 40 }: TileFlipProps) {
  const [revealed, setRevealed] = useState(false);
  const chars = text.split('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealed(true);
      setTimeout(onComplete, durationMs + chars.length * stagger);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-wrap gap-1 justify-center" role="status" aria-live="polite">
      {chars.map((char, i) => (
        <motion.span
          key={i}
          initial={{ rotateY: 90, opacity: 0 }}
          animate={revealed ? { rotateY: 0, opacity: 1 } : {}}
          transition={{ delay: i * (stagger / 1000), duration: durationMs / 1000 }}
          className="inline-block"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </div>
  );
}
