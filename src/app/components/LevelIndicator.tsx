import { motion } from 'motion/react';
import { Crown } from 'lucide-react';

interface LevelIndicatorProps {
  level: number;
  experience: number;
  maxExperience: number;
}

export function LevelIndicator({ level, experience, maxExperience }: LevelIndicatorProps) {
  const percentage = (experience / maxExperience) * 100;

  return (
    <div className="relative">
      {/* Level Badge */}
      <motion.div
        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg border-2 border-purple-400/50 shadow-lg shadow-purple-500/50 mb-3"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <Crown className="w-5 h-5 text-yellow-400" fill="currentColor" />
        <span className="text-lg font-bold text-white tracking-wider">
          LEVEL {level}
        </span>
        
        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 rounded-lg bg-purple-400/20"
          animate={{
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      {/* Experience Bar */}
      <div className="relative">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-gray-400 uppercase tracking-wide">Experience</span>
          <span className="text-xs text-gray-300 font-mono">
            {experience} / {maxExperience}
          </span>
        </div>
        
        <div className="relative h-3 bg-black/60 rounded-full border border-purple-900/50 overflow-hidden">
          {/* XP fill */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-purple-500 via-violet-500 to-fuchsia-500 origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: percentage / 100 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Shimmer */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
