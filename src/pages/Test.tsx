import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { api } from '../services/api';

export const Test: React.FC = () => {
  const navigate = useNavigate();
  const { testImages, addAnswer, userProfile, memorizationImages, setResult } = useStore();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const loadTimeRef = useRef<number>(0);

  useEffect(() => {
    if (testImages.length === 0) {
      navigate('/');
    }
  }, [testImages, navigate]);

  const handleImageLoad = () => {
    setImageLoaded(true);
    loadTimeRef.current = performance.now();
  };

  const handleAnswer = async (answer: 'seen' | 'new') => {
    const reactionTime = performance.now() - loadTimeRef.current;
    const currentImage = testImages[currentIndex];
    
    addAnswer({
      imageId: currentImage.id,
      answer,
      reactionTime
    });

    if (currentIndex < testImages.length - 1) {
      setImageLoaded(false);
      setCurrentIndex(prev => prev + 1);
    } else {
      // Complete test
      setIsSubmitting(true);
      try {
        const currentAnswers = useStore.getState().answers;
        
        // Use mock API instead of fetch
        const result = await api.completeTest({
          userProfile: userProfile!,
          answers: [...currentAnswers, { imageId: currentImage.id, answer, reactionTime }],
          memorizationImages
        });
        
        setResult(result);
        navigate('/result');
      } catch (error) {
        console.error("Failed to submit test", error);
        setIsSubmitting(false);
      }
    }
  };

  if (testImages.length === 0) return null;

  const progress = ((currentIndex) / testImages.length) * 100;

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-6 max-w-3xl mx-auto w-full">
      <div className="w-full mb-8">
        <div className="flex justify-between text-sm font-medium text-slate-500 mb-2">
          <span>Progress</span>
          <span>{currentIndex + 1} / {testImages.length}</span>
        </div>
        <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-blue-600"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Recognition Phase</h2>
        <p className="text-slate-600">Did you see this face in the memorization phase?</p>
      </div>

      <div className="relative w-64 h-64 md:w-80 md:h-80 bg-white rounded-3xl shadow-xl border-4 border-white mb-10 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        )}
        <AnimatePresence mode="wait">
          <motion.img
            key={testImages[currentIndex].id}
            src={testImages[currentIndex].url}
            alt="Test Face"
            onLoad={handleImageLoad}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: imageLoaded ? 1 : 0, scale: imageLoaded ? 1 : 0.95 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>

      <div className="flex gap-4 w-full max-w-md">
        <button
          onClick={() => handleAnswer('seen')}
          disabled={!imageLoaded || isSubmitting}
          className="flex-1 flex items-center justify-center gap-2 py-4 bg-white border-2 border-blue-600 text-blue-600 rounded-2xl font-bold text-lg hover:bg-blue-50 focus:ring-4 focus:ring-blue-100 transition-all disabled:opacity-50"
        >
          <CheckCircle2 className="w-6 h-6" />
          Seen Before
        </button>
        <button
          onClick={() => handleAnswer('new')}
          disabled={!imageLoaded || isSubmitting}
          className="flex-1 flex items-center justify-center gap-2 py-4 bg-white border-2 border-slate-300 text-slate-700 rounded-2xl font-bold text-lg hover:bg-slate-50 focus:ring-4 focus:ring-slate-100 transition-all disabled:opacity-50"
        >
          <XCircle className="w-6 h-6" />
          New Face
        </button>
      </div>
    </div>
  );
};
