import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Loader2 } from 'lucide-react';
import { LeaderboardEntry } from '../types';
import { api } from '../services/api';

export const Leaderboard: React.FC = () => {
  const [leaders, setLeaders] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getLeaderboard()
      .then(data => {
        setLeaders(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch leaderboard', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex-grow p-6 max-w-5xl mx-auto w-full">
      <div className="flex items-center gap-3 mb-8">
        <Trophy className="w-8 h-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-slate-900">Global Leaderboard</h1>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : leaders.length === 0 ? (
          <div className="p-12 text-center text-slate-500">No entries yet. Take the test to be the first!</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200">
                  <th className="p-4 font-medium">Rank</th>
                  <th className="p-4 font-medium">Participant</th>
                  <th className="p-4 font-medium">Country</th>
                  <th className="p-4 font-medium text-right">Accuracy</th>
                  <th className="p-4 font-medium text-right">Avg Time</th>
                  <th className="p-4 font-medium">Classification</th>
                </tr>
              </thead>
              <tbody>
                {leaders.map((user, index) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={user._id || index} 
                    className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="p-4">
                      {index < 3 ? (
                        <Medal className={`w-6 h-6 ${index === 0 ? 'text-yellow-500' : index === 1 ? 'text-slate-400' : 'text-amber-600'}`} />
                      ) : (
                        <span className="text-slate-500 font-medium px-2">{index + 1}</span>
                      )}
                    </td>
                    <td className="p-4 font-semibold text-slate-900">{user.name}</td>
                    <td className="p-4 text-slate-600">{user.country}</td>
                    <td className="p-4 text-right font-bold text-blue-600">{user.finalAccuracy}%</td>
                    <td className="p-4 text-right text-slate-600 font-mono">{user.averageReactionTime}ms</td>
                    <td className="p-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                        user.classification.includes('Super') ? 'bg-purple-100 text-purple-700' :
                        user.classification.includes('High') ? 'bg-blue-100 text-blue-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {user.classification}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
