import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

interface HealthBarProps {
  current: number;
  max: number;
  label?: string;
}

export function HealthBar({ current, max, label = "HP" }: HealthBarProps) {
  const percentage = (current / max) * 100;
  const isLow = percentage < 30;
  const isCritical = percentage < 15;

  return (
    <div className="relative">
      {/* Label */}
      <div className="flex items-center gap-2 mb-2">
        <Heart className="w-5 h-5 text-red-500" fill="currentColor" />
        <span className="text-sm font-semibold text-gray-200 tracking-wider uppercase">
          {label}
        </span>
        <span className="ml-auto text-sm font-mono text-gray-300">
          {current} / {max}
        </span>
      </div>

      {/* Bar Container */}
      <div className="relative h-8 bg-black/60 rounded-lg border-2 border-red-900/50 overflow-hidden shadow-lg">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/20 to-transparent" />

        {/* Health fill */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-500 to-red-400 origin-left"
          initial={{ scaleX: 1 }}
          animate={{ 
            scaleX: percentage / 100,
          }}
          transition={{ 
            duration: 0.5,
            ease: "easeOut"
          }}
        >
          {/* Shine effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </motion.div>

        {/* Pulse animation for low health */}
        {isLow && (
          <motion.div
            className="absolute inset-0 bg-red-500/30"
            animate={{
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: isCritical ? 0.5 : 1,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}

        {/* Inner border highlight */}
        <div className="absolute inset-0 rounded-lg border border-white/10 pointer-events-none" />
      </div>
    </div>
  );
}
