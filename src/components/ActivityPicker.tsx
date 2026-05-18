import React from 'react';
import { motion } from 'motion/react';
import { Palette, Wind, MessageSquare, RefreshCcw, ChevronRight, Lock } from 'lucide-react';
import { cn } from '../lib/utils';

interface ActivityPickerProps {
  onSelect: (activity: string) => void;
  onCancel: () => void;
  completedActivities: string[];
}

const ACTIVITIES = [
  { 
    id: 'Name Sketch', 
    icon: <Palette className="w-6 h-6 md:w-8 md:h-8" />, 
    color: 'bg-indigo-50 text-indigo-600', 
    accent: 'indigo',
    desc: 'Draw your name creatively and express your identity through art. A creative self-introduction activity.' 
  },
  { 
    id: 'Emotion Wave', 
    icon: <Wind className="w-6 h-6 md:w-8 md:h-8" />, 
    color: 'bg-pink-50 text-pink-600', 
    accent: 'pink',
    desc: 'Draw your emotional waves and express current feelings digitally. Explore emotional changes through art.' 
  },
  { 
    id: 'Personal Message', 
    icon: <MessageSquare className="w-6 h-6 md:w-8 md:h-8" />, 
    color: 'bg-amber-50 text-amber-600', 
    accent: 'amber',
    desc: 'Create symbolic art messages and use colors to show emotions. Share feelings through creative drawing.' 
  },
  { 
    id: 'Rebuild', 
    icon: <RefreshCcw className="w-6 h-6 md:w-8 md:h-8" />, 
    color: 'bg-emerald-50 text-emerald-600', 
    accent: 'emerald',
    desc: 'Recreate broken objects into new meaning and build positive emotional reflection. Encourage personal growth through art.' 
  },
];

export default function ActivityPicker({ onSelect, onCancel, completedActivities }: ActivityPickerProps) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 md:p-10 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="max-w-5xl w-full glass rounded-[3rem] p-8 md:p-14 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] my-auto border-white/80"
      >
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-12">
           <div>
             <h2 className="serif text-4xl md:text-5xl font-bold mb-3 text-slate-900 tracking-tight">Select Activity</h2>
             <p className="text-sm md:text-base opacity-60 max-w-md font-medium text-slate-600">
               Complete activities step by step to unlock new therapeutic experiences. Start with <span className="text-brand-primary font-bold">Name Sketch</span>.
             </p>
           </div>
           <button 
             onClick={onCancel} 
             className="px-6 py-2 bg-slate-100/80 hover:bg-slate-200 text-slate-600 rounded-full font-bold text-xs uppercase tracking-widest transition-all"
           >
             Close
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {ACTIVITIES.map((act, index) => {
            const isUnlocked = index === 0 || completedActivities.includes(ACTIVITIES[index - 1].id);
            const isCompleted = completedActivities.includes(act.id);
            
            return (
              <button
                key={act.id}
                disabled={!isUnlocked}
                onClick={() => onSelect(act.id)}
                className={cn(
                  "group flex items-center gap-6 p-6 md:p-8 rounded-[2.5rem] transition-all duration-500 text-left border-2 relative overflow-hidden",
                  isUnlocked 
                    ? "bg-white hover:border-brand-primary hover:shadow-2xl hover:shadow-brand-primary/10 border-slate-100 active:scale-[0.99]" 
                    : "bg-slate-50 border-transparent opacity-60 cursor-not-allowed"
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
                  "w-16 h-16 md:w-20 md:h-20 rounded-3xl transition-all flex items-center justify-center shrink-0 shadow-sm", 
                  isUnlocked ? act.color : "bg-slate-200 text-slate-400"
                )}>
                   {isUnlocked ? act.icon : <Lock className="w-6 h-6 md:w-7 md:h-7" />}
                </div>
                <div className="flex-1 min-w-0 pr-4">
                   <div className="flex items-center gap-3 mb-2">
                     <h3 className="font-bold text-lg md:text-xl text-slate-900 truncate tracking-tight">{act.id}</h3>
                     {isCompleted && (
                       <span className="text-[10px] bg-emerald-500 text-white px-3 py-1 rounded-full font-black tracking-widest shadow-lg shadow-emerald-500/20 uppercase">
                         Done
                       </span>
                     )}
                   </div>
                   <p className={cn(
                     "text-sm md:text-base leading-relaxed font-medium text-slate-500 line-clamp-2 transition-colors duration-500",
                     isUnlocked ? "group-hover:text-slate-700" : "opacity-50"
                   )}>
                     {act.desc}
                   </p>
                </div>
                {isUnlocked && (
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all duration-300 shadow-sm shrink-0">
                    <ChevronRight className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
