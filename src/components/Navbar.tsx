import { Menu, Moon, Sun, Trees, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Get Involved', to: '/get-involved' },
  { label: 'Initiatives', to: '/initiatives' },
];

export default function Navbar() {
  const [isOpen, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/30 bg-white/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2 text-eco-700 dark:text-eco-300">
          <Trees size={22} />
          <span className="text-lg font-bold tracking-tight">Eco Campaign</span>
        </NavLink>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition hover:text-eco-600 dark:hover:text-eco-300 ${
                  isActive ? 'text-eco-600 dark:text-eco-300' : 'text-slate-600 dark:text-slate-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full border border-eco-200 bg-white p-2 text-eco-700 shadow-soft transition hover:scale-105 dark:border-slate-700 dark:bg-slate-800 dark:text-eco-300"
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <button
            className="rounded-full border border-eco-200 bg-white p-2 text-slate-600 md:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-eco-100 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 font-medium text-slate-700 transition hover:bg-eco-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
