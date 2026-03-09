import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, BarChart3, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors">
                <BrainCircuit className="w-8 h-8" />
                <span className="font-bold text-xl tracking-tight">Super Recogniser</span>
              </Link>
            </div>
            <div className="flex items-center gap-6">
              <Link to="/leaderboard" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors font-medium">
                <Trophy className="w-5 h-5" />
                <span className="hidden sm:inline">Leaderboard</span>
              </Link>
              <Link to="/analytics" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors font-medium">
                <BarChart3 className="w-5 h-5" />
                <span className="hidden sm:inline">Analytics</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow flex flex-col relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex-grow flex flex-col"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};
