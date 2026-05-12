import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { motion } from 'motion/react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="p-2 rounded-full border border-brand-white/10 hover:border-brand-accent/50 transition-colors flex items-center justify-center text-brand-white"
      aria-label="Toggle Theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-brand-accent transition-all animate-in fade-in zoom-in duration-300" />
      ) : (
        <Moon className="w-5 h-5 text-brand-accent transition-all animate-in fade-in zoom-in duration-300" />
      )}
    </motion.button>
  );
}
