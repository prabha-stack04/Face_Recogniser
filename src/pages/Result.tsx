import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { Trophy, Clock, Target, RotateCcw, BarChart } from 'lucide-react';

export const Result: React.FC = () => {
  const navigate = useNavigate();
  const { result, userProfile, resetTest } = useStore();

  useEffect(() => {
    if (!result || !userProfile) {
      navigate('/');
    }
  }, [result, userProfile, navigate]);

  if (!result || !userProfile) return null;

  const getClassificationColor = (classification: string) => {
    if (classification === 'Potential Super Recogniser') return 'text-purple-600 bg-purple-100';
    if (classification === 'High Recogniser') return 'text-blue-600 bg-blue-100';
    return 'text-slate-600 bg-slate-100';
  };

  return (
    <div className="flex-grow flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl shadow-slate-200/50 w-full max-w-2xl border border-slate-100 text-center"
      >
        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy className="w-10 h-10 text-blue-600" />
        </div>
        
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Assessment Complete</h2>
        <p className="text-slate-500 mb-8">Great job, {userProfile.name}! Here are your results.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col items-center">
            <Target className="w-8 h-8 text-blue-500 mb-3" />
            <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Accuracy</span>
            <span className="text-4xl font-extrabold text-slate-900 mt-1">{result.finalAccuracy}%</span>
          </div>
          
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col items-center">
            <Clock className="w-8 h-8 text-blue-500 mb-3" />
            <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Avg Reaction Time</span>
            <span className="text-4xl font-extrabold text-slate-900 mt-1">{result.averageReactionTime}ms</span>
          </div>
        </div>

        <div className="mb-10">
          <span className="text-sm font-medium text-slate-500 uppercase tracking-wider block mb-3">Classification</span>
          <div className={`inline-block px-6 py-3 rounded-full text-lg font-bold ${getClassificationColor(result.classification)}`}>
            {result.classification}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => {
              resetTest();
              navigate('/');
            }}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            Retake Test
          </button>
          <button
            onClick={() => navigate('/leaderboard')}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-all"
          >
            <BarChart className="w-5 h-5" />
            View Leaderboard
          </button>
        </div>
      </motion.div>
    </div>
  );
};
