import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../App.tsx';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
  <motion.button
      onClick={toggleTheme}
      className="p-3 bg-slate-100 dark:bg-slate-700 rounded-2xl border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow-md hover:bg-slate-200 dark:hover:bg-slate-600 transition-all btn-secondary"
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.05 }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={String(isDark)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {isDark ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-gray-800" />}
        </motion.div>
      </AnimatePresence>
    </motion.button>
  );
}
