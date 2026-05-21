import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Smile, Meh, Frown, Save, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { Reflection } from '../types';

interface ReflectionPageProps {
  artworkData: string;
  onSave: (reflection: Reflection) => void;
}

const EMOTIONS = [
  { id: 'happy', icon: <Smile />, label: 'Relieved' },
  { id: 'neutral', icon: <Meh />, label: 'Content' },
  { id: 'sad', icon: <Frown />, label: 'Still Thinking' },
];

export default function ReflectionPage({ artworkData, onSave }: ReflectionPageProps) {
  const [beforeState, setBeforeState] = useState('');
  const [afterState, setAfterState] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      beforeState,
      afterState,
      notes,
      timestamp: Date.now()
    });
  };

  return (
    <div className="min-h-screen gradient-mesh p-4 sm:p-8 md:p-14 overflow-y-auto">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        <motion.div
           initial={{ x: -30, opacity: 0 }}
           animate={{ x: 0, opacity: 1 }}
           className="lg:col-span-7"
        >
          <div className="mb-8 md:mb-10">
            <h2 className="serif text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-slate-900 tracking-tight flex items-center gap-4">
              <div className="p-2 sm:p-3 bg-brand-primary/10 rounded-2xl">
                <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-brand-primary" />
              </div>
              Session Reflection
            </h2>
            <p className="text-slate-500 font-medium text-sm sm:text-base ml-12 sm:ml-16">Capture the emotional transition and therapeutic insights from this creative session.</p>
          </div>
          
          <div className="glass rounded-[2rem] md:rounded-[3rem] p-6 sm:p-10 md:p-12 space-y-8 md:space-y-12 shadow-2xl border-white/80">
            <div className="space-y-4 md:space-y-6">
              <label className="block text-[10px] font-black mb-2 text-brand-primary uppercase tracking-[0.3em]">How did you feel BEFORE the session?</label>
              <div className="grid grid-cols-3 gap-3 md:gap-4">
                {EMOTIONS.map(e => (
                  <button
                    key={`before-${e.id}`}
                    onClick={() => setBeforeState(e.id)}
                    className={cn(
                      "flex flex-col items-center gap-2 md:gap-3 p-3 sm:p-6 rounded-2xl sm:rounded-3xl transition-all duration-500 border-2",
                      beforeState === e.id 
                        ? "bg-brand-primary text-white shadow-xl shadow-brand-primary/30 border-brand-primary scale-[1.02]" 
                        : "bg-white/40 hover:bg-white border-slate-100 text-slate-400 hover:text-slate-600"
                    )}
                  >
                    <div className={cn("p-1.5 sm:p-2 rounded-xl", beforeState === e.id ? "bg-white/20" : "bg-slate-50")}>
                      {React.cloneElement(e.icon as React.ReactElement<any>, { size: 28 })}
                    </div>
                    <span className="text-[10px] md:text-[11px] font-black uppercase tracking-wider text-center">{e.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <label className="block text-[10px] font-black mb-2 text-brand-primary uppercase tracking-[0.3em]">How do you feel NOW, after creating?</label>
              <div className="grid grid-cols-3 gap-3 md:gap-4">
                {EMOTIONS.map(e => (
                  <button
                    key={`after-${e.id}`}
                    onClick={() => setAfterState(e.id)}
                    className={cn(
                      "flex flex-col items-center gap-2 md:gap-3 p-3 sm:p-6 rounded-2xl sm:rounded-3xl transition-all duration-500 border-2",
                      afterState === e.id 
                        ? "bg-brand-primary text-white shadow-xl shadow-brand-primary/30 border-brand-primary scale-[1.02]" 
                        : "bg-white/40 hover:bg-white border-slate-100 text-slate-400 hover:text-slate-600"
                    )}
                  >
                    <div className={cn("p-1.5 sm:p-2 rounded-xl", afterState === e.id ? "bg-white/20" : "bg-slate-50")}>
                      {React.cloneElement(e.icon as React.ReactElement<any>, { size: 28 })}
                    </div>
                    <span className="text-[10px] md:text-[11px] font-black uppercase tracking-wider text-center">{e.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-[10px] font-black mb-2 text-brand-primary uppercase tracking-[0.3em]">Therapeutic & Personal Insights</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="What observations did you make? How did the process feel?"
                className="w-full min-h-[140px] md:min-h-[180px] p-5 sm:p-8 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] md:rounded-[2.5rem] outline-none focus:bg-white focus:border-brand-primary/30 focus:ring-4 focus:ring-brand-primary/5 transition-all text-slate-800 font-medium italic shadow-inner text-base md:text-lg"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full py-5 md:py-6 bg-brand-primary text-white rounded-[1.5rem] md:rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs md:text-sm flex items-center justify-center gap-4 shadow-[0_20px_50px_-10px_rgba(99,102,241,0.4)] hover:shadow-[0_20px_50px_-5px_rgba(99,102,241,0.5)] hover:scale-[1.01] active:scale-[0.98] transition-all"
            >
              <Save className="w-5 h-5 md:w-6 md:h-6" />
              Complete Reflection
            </button>
          </div>
        </motion.div>

        <motion.div
           initial={{ x: 30, opacity: 0 }}
           animate={{ x: 0, opacity: 1 }}
           className="lg:col-span-5 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6 md:mb-10 px-4">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Your Digital Expression</label>
            <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em]">Active Session</span>
          </div>
          <div className="flex-1 glass rounded-[2rem] md:rounded-[3rem] p-4 sm:p-8 flex items-center justify-center overflow-hidden border-2 border-white shadow-[0_30px_100px_-20px_rgba(0,0,0,0.15)] relative group min-h-[280px] md:min-h-[400px]">
             <div className="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
             <img src={artworkData} alt="Artwork" className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl relative z-10 transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="mt-8 md:mt-12 flex flex-col items-center gap-3">
             <div className="flex items-center gap-2 text-brand-primary/40 font-medium italic italic-serif">
                <div className="w-12 h-[1px] bg-brand-primary/20" />
                <span>Healing through creativity</span>
                <div className="w-12 h-[1px] bg-brand-primary/20" />
             </div>
             <p className="font-black tracking-[0.4em] uppercase text-[10px] text-slate-300">ART-HEAL EST. 2026</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
