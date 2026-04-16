import { motion } from 'motion/react';
import { Flame } from 'lucide-react';

interface StaminaBarProps {
  current: number;
  max: number;
  label?: string;
}

export function StaminaBar({ current, max, label = "STAMINA" }: StaminaBarProps) {
  const percentage = (current / max) * 100;

  return (
    <div className="relative">
      {/* Label */}
      <div className="flex items-center gap-2 mb-2">
        <Flame className="w-5 h-5 text-orange-400" fill="currentColor" />
        <span className="text-sm font-semibold text-gray-200 tracking-wider uppercase">
          {label}
        </span>
        <span className="ml-auto text-sm font-mono text-gray-300">
          {current} / {max}
        </span>
      </div>

      {/* Bar Container */}
      <div className="relative h-6 bg-black/60 rounded-lg border-2 border-orange-900/50 overflow-hidden shadow-lg">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-orange-950/20 to-transparent" />

        {/* Stamina fill */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-400 origin-left"
          initial={{ scaleX: 1 }}
          animate={{ 
            scaleX: percentage / 100,
          }}
          transition={{ 
            duration: 0.3,
            ease: "easeOut"
          }}
        >
          {/* Flame flicker effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-orange-600/40 to-transparent"
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Inner border highlight */}
        <div className="absolute inset-0 rounded-lg border border-white/10 pointer-events-none" />
      </div>
    </div>
  );
}
