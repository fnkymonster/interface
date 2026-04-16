import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface DamageNumberProps {
  value: number;
  type: 'damage' | 'heal' | 'critical' | 'miss';
  x: number;
  y: number;
  id: string;
  onComplete: (id: string) => void;
}

export function DamageNumber({ value, type, x, y, id, onComplete }: DamageNumberProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onComplete(id);
    }, 1500);

    return () => clearTimeout(timer);
  }, [id, onComplete]);

  const config = {
    damage: {
      color: 'text-red-500',
      prefix: '-',
      shadow: 'drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]',
      scale: 1,
    },
    heal: {
      color: 'text-green-400',
      prefix: '+',
      shadow: 'drop-shadow-[0_0_8px_rgba(74,222,128,0.8)]',
      scale: 1,
    },
    critical: {
      color: 'text-yellow-400',
      prefix: '-',
      shadow: 'drop-shadow-[0_0_12px_rgba(250,204,21,1)]',
      scale: 1.3,
    },
    miss: {
      color: 'text-gray-400',
      prefix: '',
      shadow: 'drop-shadow-[0_0_4px_rgba(156,163,175,0.6)]',
      scale: 0.9,
    },
  };

  const settings = config[type];
  const displayValue = type === 'miss' ? 'MISS' : `${settings.prefix}${value}`;

  if (!isVisible) return null;

  return (
    <motion.div
      className={`absolute font-bold ${settings.color} ${settings.shadow} pointer-events-none select-none`}
      style={{
        left: x,
        top: y,
        fontSize: type === 'critical' ? '2.5rem' : '1.5rem',
      }}
      initial={{ 
        y: 0, 
        opacity: 1, 
        scale: 0.5,
        x: 0,
      }}
      animate={{ 
        y: -80, 
        opacity: 0,
        scale: settings.scale,
        x: type === 'critical' ? [0, -10, 10, -5, 5, 0] : 0,
      }}
      transition={{
        duration: 1.5,
        ease: "easeOut",
        x: type === 'critical' ? {
          duration: 0.5,
          repeat: 1,
        } : undefined,
      }}
    >
      {type === 'critical' && (
        <motion.span
          className="absolute -inset-2 bg-yellow-400/20 rounded-full blur-xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
          }}
        />
      )}
      <span className="relative">{displayValue}</span>
    </motion.div>
  );
}
