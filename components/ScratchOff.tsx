import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface ScratchOffProps {
  text: string;
  onComplete: () => void;
  thresholdPct?: number;
}

export default function ScratchOff({ text, onComplete, thresholdPct = 45 }: ScratchOffProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isScratching, setIsScratching] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#D1D5DB';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const scratch = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparent = 0;
    
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) transparent++;
    }

    const pct = (transparent / (pixels.length / 4)) * 100;
    if (pct > thresholdPct) {
      setRevealed(true);
      onComplete();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      setRevealed(true);
      onComplete();
    }
  };

  return (
    <div className="relative" role="button" tabIndex={0} onKeyDown={handleKeyDown} aria-label="Scratch to reveal">
      <p className="text-center p-4">{text}</p>
      {!revealed && (
        <canvas
          ref={canvasRef}
          width={300}
          height={100}
          className="absolute inset-0 cursor-pointer"
          onMouseDown={() => setIsScratching(true)}
          onMouseUp={() => setIsScratching(false)}
          onMouseMove={isScratching ? scratch : undefined}
          onTouchStart={() => setIsScratching(true)}
          onTouchEnd={() => setIsScratching(false)}
          onTouchMove={isScratching ? scratch : undefined}
        />
      )}
    </div>
  );
}
