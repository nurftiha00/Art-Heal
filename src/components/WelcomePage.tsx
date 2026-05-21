import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Shield } from 'lucide-react';
import { cn } from '../lib/utils';

interface WelcomePageProps {
  onNext: () => void;
}

export default function WelcomePage({ onNext }: WelcomePageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 gradient-mesh text-slate-900">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-xl w-full glass p-6 sm:p-10 md:p-14 rounded-[2rem] sm:rounded-[3rem] md:rounded-[4rem] shadow-[-20px_40px_100px_-20px_rgba(99,102,241,0.2)] overflow-hidden relative border-white/80"
      >
        <div className="absolute -top-10 -right-10 p-4 opacity-5 pointer-events-none">
          <Sparkles className="w-64 h-64 text-brand-primary" />
        </div>

        <div className="mb-8 md:mb-10">
          <div className="w-14 h-14 md:w-16 md:h-16 bg-brand-primary text-white rounded-[1.25rem] md:rounded-[1.5rem] flex items-center justify-center font-bold shadow-xl shadow-brand-primary/40 mb-6 md:mb-8 text-xl md:text-2xl">AH</div>
          <h2 className="serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-slate-900 tracking-tight leading-tight">Welcome to <br /><span className="text-brand-primary">ART-HEAL</span></h2>
          <p className="text-sm sm:text-lg md:text-xl text-slate-600 mb-6 md:mb-10 leading-relaxed font-medium">
            A dedicated space for counseling trainees to explore emotions through the power of creativity.
          </p>
        </div>

        <div className="space-y-6 md:space-y-8 mb-8 md:mb-12">
          <FeatureItem 
            icon={<Shield className="w-6 h-6 text-emerald-600" />} 
            title="Safe Space" 
            desc="Confidential and supportive digital environment for therapeutic practice."
          />
          <FeatureItem 
            icon={<Heart className="w-6 h-6 text-pink-600" />} 
            title="Expressive Tools" 
            desc="Curated activities designed to surface complex psychological depths."
          />
        </div>

        <button
          onClick={onNext}
          className="group w-full py-5 bg-brand-primary text-white rounded-3xl text-xl font-black tracking-widest shadow-[0_20px_50px_-10px_rgba(99,102,241,0.4)] hover:shadow-[0_20px_50px_-5px_rgba(99,102,241,0.5)] hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-3 uppercase"
        >
          Begin Journey
          <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            →
          </motion.span>
        </button>
      </motion.div>
    </div>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-1 p-2 bg-brand-primary/10 rounded-xl text-brand-primary italic">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-brand-primary/80">{title}</h3>
        <p className="text-sm opacity-60 leading-tight">{desc}</p>
      </div>
    </div>
  );
}
