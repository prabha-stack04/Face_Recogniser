import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-grow flex items-center justify-center p-6 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
      
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center z-10">
        <div className="space-y-8">
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight"
            >
              Are you a <span className="text-blue-600">Super Recogniser?</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600"
            >
              Only 1-2% of the population possess extraordinary face recognition abilities. Take this scientifically-inspired test to measure your accuracy and reaction time.
            </motion.p>
          </div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/form')}
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:shadow-blue-500/50 transition-all overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Scanning Human Face Recognition Ability
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="relative mx-auto w-64 h-80 md:w-80 md:h-[400px] bg-[#04112e] rounded-3xl shadow-2xl shadow-blue-900/10 overflow-hidden border-4 border-white"
        >
          <img 
            src="https://images.dualite.app/bf22b2ab-5119-45fc-b85d-e0f72e20985c/asset-d0ac7937-c985-4c7e-917e-f53a302ab5e5.webp" 
            alt="Biometric Face Scan" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay" />
          
          {/* Scanning Line */}
          <div className="absolute left-0 right-0 h-1 bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.8)] animate-scan z-20" />
        </motion.div>
      </div>
    </div>
  );
};
