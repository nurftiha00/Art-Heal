import React from 'react';
import { motion } from 'motion/react';
import { Palette, Wind, MessageSquare, RefreshCcw, ChevronRight, Lock, Sparkles, Award } from 'lucide-react';
import { cn } from '../lib/utils';

interface ActivityPickerProps {
  onSelect: (activity: string) => void;
  onCancel: () => void;
  completedActivities: string[];
  isPremium?: boolean;
  onUpgrade?: () => void;
}

const ACTIVITIES = [
  { 
    id: 'Name Sketch', 
    icon: <Palette className="w-6 h-6 md:w-8 md:h-8" />, 
    color: 'bg-indigo-50 text-indigo-600', 
    accent: 'indigo',
    desc: 'Draw your name creatively and express your identity through art. A creative self-introduction activity.',
    isPremium: false
  },
  { 
    id: 'Emotion Wave', 
    icon: <Wind className="w-6 h-6 md:w-8 md:h-8" />, 
    color: 'bg-pink-50 text-pink-600', 
    accent: 'pink',
    desc: 'Draw your emotional waves and express current feelings digitally. Explore emotional changes through art.',
    isPremium: false
  },
  { 
    id: 'Personal Message', 
    icon: <MessageSquare className="w-6 h-6 md:w-8 md:h-8" />, 
    color: 'bg-amber-50 text-amber-600', 
    accent: 'amber',
    desc: 'Create symbolic art messages and use colors to show emotions. Share feelings through creative drawing.',
    isPremium: false
  },
  { 
    id: 'Rebuild', 
    icon: <RefreshCcw className="w-6 h-6 md:w-8 md:h-8" />, 
    color: 'bg-emerald-50 text-emerald-600', 
    accent: 'emerald',
    desc: 'Recreate broken objects into new meaning and build positive emotional reflection. Encourage personal growth through art.',
    isPremium: false
  },
  { 
    id: 'Symbolic Integration', 
    icon: <Sparkles className="w-6 h-6 md:w-8 md:h-8" />, 
    color: 'bg-purple-50 text-purple-600', 
    accent: 'purple',
    desc: 'Advanced counseling practice session translating client archetypes, shadow triggers, and dream symbolism into structured art.',
    isPremium: true
  },
  { 
    id: 'Bilateral Integration', 
    icon: <Award className="w-6 h-6 md:w-8 md:h-8" />, 
    color: 'bg-violet-50 text-violet-600', 
    accent: 'violet',
    desc: 'Specialized emotional intervention exercise utilizing bilateral drawing techniques for cerebral balance and sensory relief.',
    isPremium: true
  }
];

export default function ActivityPicker({ onSelect, onCancel, completedActivities, isPremium = false, onUpgrade }: ActivityPickerProps) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 md:p-10 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="max-w-5xl w-full glass rounded-[3rem] p-6 sm:p-10 md:p-14 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] my-auto border-white/80"
      >
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8 md:mb-12">
           <div>
             <h2 className="serif text-3xl md:text-5xl font-bold mb-3 text-slate-900 tracking-tight">Select Training Activity</h2>
             <p className="text-sm md:text-base opacity-70 max-w-xl font-medium text-slate-600">
               Complete activities step by step to unlock new therapeutic experiences. Complete standard entries to progress towards your digital training certificate.
             </p>
           </div>
           <button 
             onClick={onCancel} 
             className="px-6 py-2 bg-slate-100/80 hover:bg-slate-200 text-slate-600 rounded-full font-bold text-xs uppercase tracking-widest transition-all"
           >
             Close
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {ACTIVITIES.map((act, index) => {
            // Standard unlock: previous activity must be complete.
            // If it is premium, it requires isPremium to be true.
            const isStandardCandidate = !act.isPremium;
            const standardPredecessors = ACTIVITIES.filter(a => !a.isPremium);
            const standardPrecIndex = standardPredecessors.findIndex(a => a.id === act.id);
            const isUnlocked = act.isPremium 
              ? isPremium 
              : (standardPrecIndex === 0 || completedActivities.includes(standardPredecessors[standardPrecIndex - 1].id));
            
            const isCompleted = completedActivities.includes(act.id);
            const isLockedPremium = act.isPremium && !isPremium;
            
            return (
              <div key={act.id} className="relative">
                <button
                  disabled={!isUnlocked && !isLockedPremium}
                  onClick={() => {
                    if (isLockedPremium) {
                      // Handled recursively
                      return;
                    }
                    onSelect(act.id);
                  }}
                  className={cn(
                    "w-full group flex items-center gap-4 sm:gap-6 p-5 md:p-6 rounded-[2rem] transition-all duration-300 text-left border-2 relative overflow-hidden",
                    isUnlocked 
                      ? "bg-white hover:border-brand-primary hover:shadow-xl hover:shadow-brand-primary/10 border-slate-100 active:scale-[0.99] cursor-pointer" 
                      : (isLockedPremium 
                        ? "bg-indigo-50/10 border-indigo-200/40 p-5 md:p-6 cursor-default" 
                        : "bg-slate-50 border-transparent opacity-60 cursor-not-allowed")
                  )}
                >
                  {/* Background Accent Gradient */}
                  {isUnlocked && (
                    <div className={cn(
                      "absolute -right-12 -top-12 w-32 h-32 blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-1000",
                      act.id === 'Name Sketch' ? "bg-indigo-600" : 
                      act.id === 'Emotion Wave' ? "bg-pink-600" : 
                      act.id === 'Personal Message' ? "bg-amber-600" : "bg-emerald-600"
                    )} />
                  )}

                  <div className={cn(
                    "w-12 h-12 md:w-16 md:h-16 rounded-2xl transition-all flex items-center justify-center shrink-0 shadow-sm relative", 
                    isUnlocked 
                      ? act.color 
                      : (isLockedPremium 
                        ? "bg-amber-50 text-amber-600 border border-amber-100" 
                        : "bg-slate-200 text-slate-400")
                  )}>
                     {isUnlocked ? act.icon : (isLockedPremium ? <Lock className="w-5 h-5" /> : <Lock className="w-5 h-5" />)}
                  </div>
                  
                  <div className="flex-1 min-w-0 pr-2">
                     <div className="flex items-center gap-2 mb-1">
                       <h3 className="font-bold text-base md:text-lg text-slate-900 truncate tracking-tight">{act.id}</h3>
                       {isCompleted && (
                         <span className="text-[9px] bg-emerald-500 text-white px-2 py-0.5 rounded-full font-black tracking-widest shadow-lg shadow-emerald-500/10 uppercase shrink-0">
                           Done
                         </span>
                       )}
                       {act.isPremium && (
                         <span className={cn(
                           "text-[9px] px-2 py-0.5 rounded-full font-black tracking-widest uppercase shrink-0",
                           isPremium ? "bg-indigo-600 text-white" : "bg-amber-100 text-amber-800 border border-amber-200"
                         )}>
                           {isPremium ? "Premium" : "Premium Lock"}
                         </span>
                       )}
                     </div>
                     <p className={cn(
                       "text-xs md:text-sm leading-relaxed font-semibold text-slate-500 line-clamp-2 transition-colors duration-300",
                       isUnlocked ? "group-hover:text-slate-700" : "opacity-60 text-slate-400"
                     )}>
                       {act.desc}
                     </p>
                  </div>
                  
                  {isUnlocked && (
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all duration-300 shadow-sm shrink-0">
                      <ChevronRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  )}

                  {/* Lock Screen overlay card inside button if clicked or hovered */}
                  {isLockedPremium && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 via-slate-900/95 to-slate-900/95 flex flex-col justify-center p-4 text-center text-white min-h-full z-20 transition-all">
                       <p className="text-[11px] font-bold tracking-normal text-amber-200 mb-2">
                         Requires Licensed Premium Training Suite Upgrade.
                       </p>
                       <button
                         type="button"
                         onClick={(e) => {
                           e.stopPropagation();
                           onUpgrade?.();
                         }}
                         className="mx-auto px-4 py-1.5 bg-amber-500 text-slate-950 font-black text-[9px] tracking-widest uppercase rounded-full hover:bg-amber-400 active:scale-95 transition-all shadow-md"
                       >
                         Instant 1-Click Unlock
                       </button>
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
