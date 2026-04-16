import { motion } from 'motion/react';
import { Shield, Sword, Skull, Sparkles } from 'lucide-react';

type StatusType = 'buff' | 'debuff' | 'poison' | 'shield';

interface StatusIndicatorProps {
  type: StatusType;
  duration: number;
  maxDuration: number;
  label: string;
}

const statusConfig = {
  buff: {
    icon: Sparkles,
    color: 'from-cyan-500 to-blue-500',
    borderColor: 'border-cyan-500/50',
    glowColor: 'shadow-cyan-500/50',
  },
  debuff: {
    icon: Sword,
    color: 'from-rose-500 to-pink-500',
    borderColor: 'border-rose-500/50',
    glowColor: 'shadow-rose-500/50',
  },
  poison: {
    icon: Skull,
    color: 'from-green-500 to-emerald-500',
    borderColor: 'border-green-500/50',
    glowColor: 'shadow-green-500/50',
  },
  shield: {
    icon: Shield,
    color: 'from-purple-500 to-violet-500',
    borderColor: 'border-purple-500/50',
    glowColor: 'shadow-purple-500/50',
  },
};

export function StatusIndicator({ type, duration, maxDuration, label }: StatusIndicatorProps) {
  const config = statusConfig[type];
  const Icon = config.icon;
  const percentage = (duration / maxDuration) * 100;

  return (
    <motion.div
      className={`relative w-16 h-16 rounded-lg bg-black/80 border-2 ${config.borderColor} overflow-hidden shadow-lg ${config.glowColor}`}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      exit={{ scale: 0, rotate: 180 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
    >
      {/* Background glow */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${config.color} opacity-20`}
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
      </div>

      {/* Duration indicator */}
      <motion.div
        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${config.color}`}
        initial={{ scaleX: 1 }}
        animate={{ scaleX: percentage / 100 }}
        transition={{ duration: 0.3 }}
        style={{ transformOrigin: 'left' }}
      />

      {/* Pulse effect */}
      <motion.div
        className="absolute inset-0 border-2 border-white/20 rounded-lg"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Timer text */}
      <div className="absolute bottom-1 right-1">
        <span className="text-[10px] font-bold text-white drop-shadow-lg">
          {duration}s
        </span>
      </div>
    </motion.div>
  );
}
