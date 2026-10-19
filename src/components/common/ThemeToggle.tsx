import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, MoonStar, Sparkles } from 'lucide-react';
import { useTheme, Theme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

const THEME_INFO: Record<Theme, { name: string; next: string; badge: string }> = {
  light: {
    name: 'Light',
    next: 'Dark',
    badge: 'Ivory',
  },
  dark: {
    name: 'Dark',
    next: 'Dark Blue',
    badge: 'Charcoal',
  },
  'dark-blue': {
    name: 'Dark Blue',
    next: 'Light',
    badge: 'Midnight Blue',
  },
};

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '', showLabel = false }) => {
  const { theme, toggleTheme } = useTheme();
  const current = THEME_INFO[theme] || THEME_INFO.light;

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      type="button"
      className={`relative inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#D26938] ${
        theme === 'dark-blue'
          ? 'bg-[#0F172A] border-[#1E293B] text-[#38BDF8] hover:bg-[#162036] hover:border-[#38BDF8]/60 shadow-[0_0_12px_rgba(56,189,248,0.22)]'
          : theme === 'dark'
          ? 'bg-[#1F1F1D] border-[#33332D] text-[#E07A4A] hover:bg-[#2A2A26] hover:border-[#44443E] shadow-inner'
          : 'bg-[#F0EFEB] border-[#DFDFDA] text-[#D26938] hover:bg-[#E5E4DE] hover:border-[#C4C4BD] shadow-2xs'
      } ${className}`}
      aria-label={`Theme: ${current.name}. Click to switch to ${current.next}.`}
      title={`Theme: ${current.name} • Click to switch to ${current.next}`}
    >
      {/* Animated Icon Container */}
      <div className="relative w-5 h-5 flex items-center justify-center overflow-hidden shrink-0">
        <AnimatePresence mode="wait" initial={false}>
          {theme === 'light' && (
            <motion.div
              key="theme-light"
              initial={{ rotate: 90, scale: 0.2, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0.2, opacity: 0 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 22,
              }}
              className="absolute inset-0 flex items-center justify-center text-[#D26938]"
            >
              <Sun className="w-4 h-4 stroke-[2.2]" />
            </motion.div>
          )}

          {theme === 'dark' && (
            <motion.div
              key="theme-dark"
              initial={{ rotate: -90, scale: 0.2, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0.2, opacity: 0 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 22,
              }}
              className="absolute inset-0 flex items-center justify-center text-[#E07A4A]"
            >
              <Moon className="w-4 h-4 fill-current stroke-current" />
              {/* Subtle twinkling star */}
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1, 0.8, 1], opacity: [0, 1, 0.6, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                className="absolute -top-0.5 -right-0.5"
              >
                <Sparkles className="w-2 h-2 text-[#E07A4A]/70" />
              </motion.span>
            </motion.div>
          )}

          {theme === 'dark-blue' && (
            <motion.div
              key="theme-dark-blue"
              initial={{ rotate: 60, scale: 0.2, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -60, scale: 0.2, opacity: 0 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 22,
              }}
              className="absolute inset-0 flex items-center justify-center text-[#38BDF8]"
            >
              <MoonStar className="w-4 h-4 fill-current stroke-current" />
              {/* Cyan star twinkle accent */}
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0.8, 1.2, 0.9, 1.2], opacity: [0.5, 1, 0.7, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1 }}
                className="absolute -top-1 -right-1"
              >
                <Sparkles className="w-2.5 h-2.5 text-[#38BDF8]" />
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3-State Mini Dot Indicator */}
      <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
        {/* Dot 1: Light */}
        <span
          className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
            theme === 'light'
              ? 'bg-[#D26938] scale-125 ring-2 ring-[#D26938]/30'
              : 'bg-neutral-400/35 dark:bg-neutral-500/35'
          }`}
          title="Light"
        />
        {/* Dot 2: Dark Charcoal */}
        <span
          className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
            theme === 'dark'
              ? 'bg-[#E07A4A] scale-125 ring-2 ring-[#E07A4A]/30'
              : 'bg-neutral-400/35 dark:bg-neutral-500/35'
          }`}
          title="Dark"
        />
        {/* Dot 3: Dark Blue */}
        <span
          className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
            theme === 'dark-blue'
              ? 'bg-[#38BDF8] scale-125 ring-2 ring-[#38BDF8]/40 shadow-[0_0_6px_#38BDF8]'
              : 'bg-neutral-400/35 dark:bg-neutral-500/35'
          }`}
          title="Dark Blue"
        />
      </div>

      {showLabel && (
        <div className="ml-2 flex items-center gap-1.5">
          <span className="text-xs font-mono font-medium text-[#171717] dark:text-[#F3F3F0]">
            {current.name} Mode
          </span>
          <span
            className={`text-[10px] font-mono px-1.5 py-0.5 rounded border transition-colors ${
              theme === 'dark-blue'
                ? 'bg-[#0A0F1D] text-[#38BDF8] border-[#1E293B]'
                : theme === 'dark'
                ? 'bg-[#171716] text-[#E07A4A] border-[#3D3D38]'
                : 'bg-white text-[#D26938] border-[#DFDFDA]'
            }`}
          >
            {current.badge}
          </span>
        </div>
      )}
    </motion.button>
  );
};
