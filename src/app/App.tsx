import { useState } from 'react';
import { Play, Settings, BookOpen, LogOut, Sword, Flame } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  const menuItems = [
    { id: 'new', label: 'New Game', icon: Play },
    { id: 'continue', label: 'Continue', icon: Sword },
    { id: 'codex', label: 'Codex', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'exit', label: 'Exit', icon: LogOut },
  ];

  return (
    <div className="w-full h-screen relative overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1631745802672-64b9744ea7de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZmFudGFzeSUyMGNhc3RsZSUyMHJ1aW5zfGVufDF8fHx8MTc3NjIyMjEzNnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Dark Fantasy Background"
          className="w-full h-full object-cover opacity-60"
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-purple-800/30 to-black/70"></div>
      </div>

      {/* Atmospheric effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-900/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        ></motion.div>
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.25, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        ></motion.div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-500/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 50,
            }}
            animate={{
              y: -50,
              x: Math.random() * window.innerWidth,
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-8">
        {/* Game Title */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Flame className="w-12 h-12 text-red-600 drop-shadow-[0_0_20px_rgba(220,38,38,0.8)]" />
            <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-red-400 via-red-600 to-red-900 drop-shadow-[0_0_30px_rgba(220,38,38,0.8)]" style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.1em' }}>
              HITNRUN
            </h1>
            <Flame className="w-12 h-12 text-red-600 drop-shadow-[0_0_20px_rgba(220,38,38,0.8)]" />
          </div>
          <motion.p
            className="text-red-300 text-sm tracking-[0.3em] uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            Chronicles of Eternal Darkness
          </motion.p>
        </motion.div>

        {/* Menu Buttons */}
        <motion.div
          className="space-y-4 w-full max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredButton === item.id;
            
            return (
              <motion.button
                key={item.id}
                className="w-full relative group"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                onMouseEnter={() => setHoveredButton(item.id)}
                onMouseLeave={() => setHoveredButton(null)}
              >
                {/* Button background */}
                <div className={`
                  relative bg-black/60 border-2 rounded-lg px-8 py-4
                  backdrop-blur-sm transition-all duration-300
                  ${isHovered 
                    ? 'border-amber-500 shadow-[0_0_30px_rgba(251,191,36,0.4)] bg-black/80' 
                    : 'border-amber-700/50 shadow-lg'
                  }
                `}>
                  {/* Glow effect on hover */}
                  {isHovered && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/10 to-transparent rounded-lg"
                      initial={{ x: '-100%' }}
                      animate={{ x: '100%' }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    />
                  )}

                  {/* Content */}
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Icon className={`w-6 h-6 transition-all duration-300 ${
                        isHovered ? 'text-red-400 scale-110' : 'text-red-600'
                      }`} />
                      <span className={`text-xl tracking-wide transition-all duration-300 ${
                        isHovered ? 'text-red-200' : 'text-red-400'
                      }`}>
                        {item.label}
                      </span>
                    </div>
                    
                    {/* Arrow indicator */}
                    <motion.div
                      className="text-amber-400"
                      animate={{ x: isHovered ? 0 : -10, opacity: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      ▶
                    </motion.div>
                  </div>
                </div>

                {/* Decorative corners */}
                <div className={`absolute -top-1 -left-1 w-3 h-3 border-l-2 border-t-2 transition-all duration-300 ${
                  isHovered ? 'border-amber-400' : 'border-amber-700/50'
                }`}></div>
                <div className={`absolute -top-1 -right-1 w-3 h-3 border-r-2 border-t-2 transition-all duration-300 ${
                  isHovered ? 'border-amber-400' : 'border-amber-700/50'
                }`}></div>
                <div className={`absolute -bottom-1 -left-1 w-3 h-3 border-l-2 border-b-2 transition-all duration-300 ${
                  isHovered ? 'border-amber-400' : 'border-amber-700/50'
                }`}></div>
                <div className={`absolute -bottom-1 -right-1 w-3 h-3 border-r-2 border-b-2 transition-all duration-300 ${
                  isHovered ? 'border-amber-400' : 'border-amber-700/50'
                }`}></div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Footer text */}
        <motion.div
          className="absolute bottom-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <p className="text-gray-600 text-xs tracking-wider">
            Press any key to begin your journey
          </p>
        </motion.div>
      </div>

      {/* Vignette effect */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_200px_rgba(0,0,0,0.8)]"></div>
    </div>
  );
}