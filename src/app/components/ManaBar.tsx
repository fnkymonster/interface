import { motion } from 'motion/react';
import { Zap } from 'lucide-react';

interface ManaBarProps {
  current: number;
  max: number;
  label?: string;
}

export function ManaBar({ current, max, label = "MP" }: ManaBarProps) {
  const percentage = (current / max) * 100;

  return (
    <div className="relative">
      {/* Label */}
      <div className="flex items-center gap-2 mb-2">
        <Zap className="w-5 h-5 text-purple-400" fill="currentColor" />
        <span className="text-sm font-semibold text-gray-200 tracking-wider uppercase">
          {label}
        </span>
        <span className="ml-auto text-sm font-mono text-gray-300">
          {current} / {max}
        </span>
      </div>

      {/* Bar Container */}
      <div className="relative h-8 bg-black/60 rounded-lg border-2 border-purple-900/50 overflow-hidden shadow-lg">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/20 to-transparent" />

        {/* Mana fill */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-600 via-purple-500 to-violet-400 origin-left"
          initial={{ scaleX: 1 }}
          animate={{ 
            scaleX: percentage / 100,
          }}
          transition={{ 
            duration: 0.5,
            ease: "easeOut"
          }}
        >
          {/* Magical particle effect */}
          <motion.div
            className="absolute inset-0 opacity-60"
            style={{
              background: 'radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.4) 0%, transparent 50%), radial-gradient(circle at 60% 50%, rgba(147, 51, 234, 0.4) 0%, transparent 50%), radial-gradient(circle at 40% 50%, rgba(126, 34, 206, 0.4) 0%, transparent 50%)',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          />

          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "linear",
              delay: 0.5
            }}
          />
        </motion.div>

        {/* Inner border highlight */}
        <div className="absolute inset-0 rounded-lg border border-white/10 pointer-events-none" />
      </div>
    </div>
  );
}
