import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gradient-mesh select-none"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center"
      >
        <div className="mb-8 flex justify-center">
          <div className="h-32 w-32 rounded-[2.5rem] bg-white border border-slate-100 shadow-2xl flex items-center justify-center relative overflow-hidden group">
            <motion.div 
              animate={{ 
                scale: [1, 1.3, 1],
                rotate: [0, 90, 180, 270, 360]
              }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              className="w-16 h-16 bg-brand-primary rounded-full blur-2xl opacity-20 absolute"
            />
            <span className="serif text-5xl text-slate-900 font-black tracking-tighter">AH</span>
          </div>
        </div>
        <h1 className="serif text-5xl md:text-6xl font-bold tracking-tight text-slate-900 mb-3">ART-HEAL</h1>
        <p className="text-slate-500 uppercase tracking-[0.4em] text-[10px] font-black">Digital Expressive Art Therapy</p>
        
        <div className="mt-16 h-1 bg-slate-100 w-48 mx-auto rounded-full overflow-hidden shadow-inner">
          <motion.div 
            className="h-full bg-brand-primary"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
