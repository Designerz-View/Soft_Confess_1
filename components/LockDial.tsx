import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface LockDialProps {
  text: string;
  onComplete: () => void;
  angles?: number[];
}

export default function LockDial({ text, onComplete, angles = [120, 240, 300] }: LockDialProps) {
  const [currentAngle, setCurrentAngle] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < angles.length) {
        setCurrentAngle(angles[index]);
        index++;
      } else {
        setUnlocked(true);
        clearInterval(interval);
        setTimeout(onComplete, 500);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4" role="status" aria-live="polite">
      <motion.div
        animate={{ rotate: currentAngle }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="w-20 h-20 rounded-full border-4 border-gray-400 relative"
      >
        <div className="absolute top-0 left-1/2 w-1 h-8 bg-gray-600 origin-bottom" style={{ transform: 'translateX(-50%)' }} />
      </motion.div>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={unlocked ? { opacity: 1 } : {}}
        transition={{ duration: 0.3 }}
        className="text-center"
      >
        {unlocked ? text : '...'}
      </motion.p>
    </div>
  );
}
