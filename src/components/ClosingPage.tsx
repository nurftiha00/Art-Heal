import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';

interface ClosingPageProps {
  onReturnHome: () => void;
}

export default function ClosingPage({ onReturnHome }: ClosingPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-brand-bg text-[#1a1a1a]">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-md w-full glass p-10 rounded-[2.5rem] text-center shadow-xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 p-4 opacity-5 pointer-events-none">
          <Heart className="w-48 h-48" />
        </div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="mx-auto w-16 h-16 mb-6 flex items-center justify-center text-brand-primary opacity-40"
        >
          <Sparkles className="w-full h-full" />
        </motion.div>

        <h2 className="serif text-4xl font-light mb-6">Thank You for Using ART-HEAL</h2>
        
        <div className="space-y-4 mb-10 text-lg opacity-70 italic font-light">
           <p>"Creativity supports healing."</p>
           <p>"Empowering future counselors through digital expression."</p>
        </div>

        <button
          onClick={onReturnHome}
          className="w-full py-4 bg-brand-primary text-white rounded-2xl font-medium hover:shadow-lg active:scale-95 transition-all"
        >
          Return to Dashboard
        </button>
      </motion.div>
      
      <p className="mt-8 text-xs opacity-30 font-bold tracking-widest text-[#1a1a1a]">ART-HEAL APPS FOR TRAINEE</p>
    </div>
  );
}
