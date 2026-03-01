import { motion } from 'framer-motion';

interface HeartProgressProps {
  current: number;
  total: number;
}

export default function HeartProgress({ current, total }: HeartProgressProps) {
  const progress = (current / total) * 100;

  return (
    <div className="flex items-center justify-center" role="progressbar" aria-valuenow={current} aria-valuemin={0} aria-valuemax={total}>
      <motion.svg 
        width="50" 
        height="50" 
        viewBox="0 0 24 24" 
        className="text-pink-500"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2 }}
      >
        <defs>
          <linearGradient id="heartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset={`${progress}%`} stopColor="currentColor" />
            <stop offset={`${progress}%`} stopColor="#E5E7EB" />
          </linearGradient>
        </defs>
        <motion.path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="url(#heartGradient)"
        />
      </motion.svg>
    </div>
  );
}
