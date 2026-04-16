import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HealthBar } from './HealthBar';
import { ManaBar } from './ManaBar';
import { StaminaBar } from './StaminaBar';
import { StatusIndicator } from './StatusIndicator';
import { DamageNumber } from './DamageNumber';
import { LevelIndicator } from './LevelIndicator';

interface DamageEvent {
  id: string;
  value: number;
  type: 'damage' | 'heal' | 'critical' | 'miss';
  x: number;
  y: number;
}

export function GameUI() {
  const [health, setHealth] = useState(750);
  const [mana, setMana] = useState(420);
  const [stamina, setStamina] = useState(80);
  const [damageNumbers, setDamageNumbers] = useState<DamageEvent[]>([]);

  const maxHealth = 1000;
  const maxMana = 500;
  const maxStamina = 100;

  const handleDamageComplete = useCallback((id: string) => {
    setDamageNumbers(prev => prev.filter(d => d.id !== id));
  }, []);

  const simulateDamage = () => {
    const damageTypes: Array<'damage' | 'critical' | 'miss'> = ['damage', 'damage', 'critical', 'miss'];
    const type = damageTypes[Math.floor(Math.random() * damageTypes.length)];
    const baseValue = Math.floor(Math.random() * 150) + 50;
    const value = type === 'critical' ? baseValue * 2 : baseValue;

    if (type !== 'miss') {
      setHealth(prev => Math.max(0, prev - value));
    }

    const newDamage: DamageEvent = {
      id: `${Date.now()}-${Math.random()}`,
      value,
      type,
      x: Math.random() * 300 + 50,
      y: Math.random() * 100 + 200,
    };

    setDamageNumbers(prev => [...prev, newDamage]);
  };

  const simulateHeal = () => {
    const healValue = Math.floor(Math.random() * 100) + 50;
    setHealth(prev => Math.min(maxHealth, prev + healValue));

    const newHeal: DamageEvent = {
      id: `${Date.now()}-${Math.random()}`,
      value: healValue,
      type: 'heal',
      x: Math.random() * 300 + 50,
      y: Math.random() * 100 + 200,
    };

    setDamageNumbers(prev => [...prev, newHeal]);
  };

  const simulateManaUse = () => {
    setMana(prev => Math.max(0, prev - 50));
    setTimeout(() => {
      setMana(prev => Math.min(maxMana, prev + 30));
    }, 1000);
  };

  const simulateStaminaUse = () => {
    setStamina(prev => Math.max(0, prev - 25));
    setTimeout(() => {
      setStamina(prev => Math.min(maxStamina, prev + 15));
    }, 800);
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(147, 51, 234, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(88, 28, 135, 0.3) 0%, transparent 50%)',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/60" />

      <div className="relative z-10 p-8 h-full flex flex-col">
        {/* Top Left - Player Stats */}
        <motion.div
          className="max-w-md space-y-4 bg-black/40 backdrop-blur-sm p-6 rounded-2xl border border-purple-500/30 shadow-2xl"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
        >
          <LevelIndicator level={47} experience={8450} maxExperience={10000} />
          
          <HealthBar current={health} max={maxHealth} />
          <ManaBar current={mana} max={maxMana} />
          <StaminaBar current={stamina} max={maxStamina} />
        </motion.div>

        {/* Top Right - Status Effects */}
        <motion.div
          className="absolute top-8 right-8 flex gap-3"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
        >
          <AnimatePresence>
            <StatusIndicator type="shield" duration={12} maxDuration={30} label="Shield" />
            <StatusIndicator type="buff" duration={8} maxDuration={15} label="Strength" />
            <StatusIndicator type="poison" duration={5} maxDuration={10} label="Poison" />
          </AnimatePresence>
        </motion.div>

        {/* Center - Damage Numbers */}
        <div className="absolute inset-0 pointer-events-none">
          <AnimatePresence>
            {damageNumbers.map(damage => (
              <DamageNumber
                key={damage.id}
                {...damage}
                onComplete={handleDamageComplete}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Center - Action Buttons (for demo) */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3, type: "spring" }}
        >
          <button
            onClick={simulateDamage}
            className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg border-2 border-red-400/50 shadow-lg shadow-red-500/50 transition-all hover:scale-105 active:scale-95"
          >
            Take Damage
          </button>
          <button
            onClick={simulateHeal}
            className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-lg border-2 border-green-400/50 shadow-lg shadow-green-500/50 transition-all hover:scale-105 active:scale-95"
          >
            Heal
          </button>
          <button
            onClick={simulateManaUse}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg border-2 border-purple-400/50 shadow-lg shadow-purple-500/50 transition-all hover:scale-105 active:scale-95"
          >
            Cast Spell
          </button>
          <button
            onClick={simulateStaminaUse}
            className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-lg border-2 border-orange-400/50 shadow-lg shadow-orange-500/50 transition-all hover:scale-105 active:scale-95"
          >
            Use Stamina
          </button>
        </motion.div>

        {/* Decorative frame corners */}
        <svg className="absolute top-0 left-0 w-32 h-32 text-purple-500/30" viewBox="0 0 100 100">
          <path d="M0,0 L100,0 L100,5 L5,5 L5,100 L0,100 Z" fill="currentColor" />
        </svg>
        <svg className="absolute top-0 right-0 w-32 h-32 text-purple-500/30" viewBox="0 0 100 100">
          <path d="M0,0 L100,0 L100,100 L95,100 L95,5 L0,5 Z" fill="currentColor" />
        </svg>
        <svg className="absolute bottom-0 left-0 w-32 h-32 text-purple-500/30" viewBox="0 0 100 100">
          <path d="M0,0 L5,0 L5,95 L100,95 L100,100 L0,100 Z" fill="currentColor" />
        </svg>
        <svg className="absolute bottom-0 right-0 w-32 h-32 text-purple-500/30" viewBox="0 0 100 100">
          <path d="M0,95 L95,95 L95,0 L100,0 L100,100 L0,100 Z" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
