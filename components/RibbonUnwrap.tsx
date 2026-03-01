import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface RibbonUnwrapProps {
  text: string;
  onComplete: () => void;
  durationMs?: number;
}

export default function RibbonUnwrap({ text, onComplete, durationMs = 900 }: RibbonUnwrapProps) {
  const [unwrapped, setUnwrapped] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setUnwrapped(true);
      setTimeout(onComplete, durationMs);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative overflow-hidden" role="status" aria-live="polite">
      <motion.div
        initial={{ scaleX: 1 }}
        animate={unwrapped ? { scaleX: 0 } : {}}
        transition={{ duration: durationMs / 1000, ease: 'easeInOut' }}
        className="absolute inset-0 bg-gradient-to-r from-pink-300 to-purple-300 origin-left z-10"
        style={{ transformOrigin: 'left' }}
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={unwrapped ? { opacity: 1 } : {}}
        transition={{ delay: durationMs / 2000, duration: 0.3 }}
        className="relative z-0 text-center"
      >
        {text}
      </motion.p>
    </div>
  );
}
