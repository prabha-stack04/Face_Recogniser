import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { Timer } from 'lucide-react';

export const Memorization: React.FC = () => {
  const navigate = useNavigate();
  const { memorizationImages, testImages } = useStore();
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    if (memorizationImages.length === 0) {
      navigate('/');
      return;
    }

    // Preload test images
    testImages.forEach(img => {
      const image = new Image();
      image.src = img.url;
    });

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [memorizationImages, testImages, navigate]);

  // Separate effect for navigation to avoid state updater side-effects
  useEffect(() => {
    if (timeLeft === 0) {
      navigate('/test');
    }
  }, [timeLeft, navigate]);

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-6 max-w-5xl mx-auto w-full">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Memorization Phase</h2>
        <p className="text-slate-600">Study these faces carefully. You will be tested on them shortly.</p>
        
        <div className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-md border border-slate-100">
          <Timer className={`w-6 h-6 ${timeLeft <= 3 ? 'text-red-500 animate-pulse' : 'text-blue-600'}`} />
          <span className={`text-2xl font-mono font-bold ${timeLeft <= 3 ? 'text-red-500' : 'text-slate-800'}`}>
            00:{timeLeft.toString().padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full">
        {memorizationImages.map((img, index) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="aspect-square rounded-2xl overflow-hidden bg-white shadow-lg border-4 border-white"
          >
            <img 
              src={img.url} 
              alt={`Face ${index + 1}`} 
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
