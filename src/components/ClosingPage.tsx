import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, ArrowRight, Check, Award, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';

interface ClosingPageProps {
  onReturnHome: () => void;
  onNextActivity?: (nextAct: string) => void;
  currentActivity: string;
}

const ACTIVITIES = [
  { id: 'Name Sketch', label: 'Name Sketch' },
  { id: 'Emotion Wave', label: 'Emotion Wave' },
  { id: 'Personal Message', label: 'Personal Message' },
  { id: 'Rebuild', label: 'Rebuild' }
];

export default function ClosingPage({ onReturnHome, onNextActivity, currentActivity }: ClosingPageProps) {
  const currentIndex = ACTIVITIES.findIndex(a => a.id === currentActivity);
  const nextActivity = currentIndex !== -1 && currentIndex < ACTIVITIES.length - 1 ? ACTIVITIES[currentIndex + 1] : null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 gradient-mesh text-slate-900 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="max-w-2xl w-full glass p-6 md:p-12 rounded-[2.5rem] md:rounded-[3rem] text-center shadow-[0_45px_100px_-20px_rgba(0,0,0,0.15)] relative overflow-hidden border-white/80"
      >
        <div className="absolute top-0 left-0 p-4 opacity-5 pointer-events-none">
          <Heart className="w-48 h-48 text-indigo-600" />
        </div>

        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto w-16 h-16 mb-4 flex items-center justify-center text-brand-primary"
        >
          {nextActivity ? (
            <Sparkles className="w-12 h-12 text-indigo-600" />
          ) : (
            <Award className="w-14 h-14 text-emerald-500" />
          )}
        </motion.div>

        <h2 className="serif text-3xl md:text-4xl font-bold mb-2 text-slate-900 tracking-tight">
          {nextActivity ? 'Activity Completed!' : 'Therapeutic Path Completed!'}
        </h2>
        <p className="text-slate-500 font-medium text-sm md:text-base mb-8 max-w-md mx-auto">
          {nextActivity 
            ? `You have successfully completed ${currentActivity}. Take a moment to integrate those insights before continuing.`
            : 'Unbelievable effort! You have completed all four expressive art therapy modules, expanding your self-expression toolbox.'
          }
        </p>

        {/* Activity sequence progress indicator */}
        <div className="bg-slate-50/50 rounded-2xl md:rounded-3xl p-5 md:p-6 mb-8 border border-slate-100 max-w-lg mx-auto">
          <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-4 text-left">Your Training Sequence</h4>
          <div className="flex items-center justify-between w-full relative">
            {ACTIVITIES.map((act, idx) => {
              const isCompleted = idx < currentIndex;
              const isCurrent = idx === currentIndex;
              const isUpcoming = idx > currentIndex;

              return (
                <React.Fragment key={act.id}>
                  {/* Step bubble */}
                  <div className="flex flex-col items-center z-10 relative flex-1">
                    <div 
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-500 shadow-sm border-2",
                        isCompleted ? "bg-emerald-500 border-emerald-500 text-white" :
                        isCurrent ? "bg-indigo-600 border-indigo-600 text-white ring-4 ring-indigo-100 ring-offset-0 scale-110" :
                        "bg-white border-slate-200 text-slate-400"
                      )}
                    >
                      {isCompleted ? (
                        <Check className="w-4 h-4 stroke-[3px]" />
                      ) : (
                        <span>{idx + 1}</span>
                      )}
                    </div>
                    <span 
                      className={cn(
                        "text-[9px] md:text-[10px] font-bold mt-2 transition-all block max-w-[70px] whitespace-normal leading-tight text-center",
                        isCompleted ? "text-emerald-600 font-bold" :
                        isCurrent ? "text-indigo-600 font-extrabold" :
                        "text-slate-400"
                      )}
                    >
                      {act.label}
                    </span>
                  </div>

                  {/* Connecting Line */}
                  {idx < ACTIVITIES.length - 1 && (
                    <div className="h-[2px] flex-1 -mt-5 bg-slate-200 relative">
                      <div 
                        className={cn(
                          "absolute inset-y-0 left-0 bg-emerald-500 transition-all duration-700",
                          idx < currentIndex ? "w-full" : "w-0"
                        )}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Action button container */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          {nextActivity && onNextActivity && (
            <button
              onClick={() => onNextActivity(nextActivity.id)}
              className="flex-1 py-4 px-6 bg-brand-primary text-white rounded-2xl font-black text-sm uppercase tracking-wider flex items-center justify-center gap-3 transition-all hover:scale-[1.01] active:scale-95 shadow-lg shadow-brand-primary/20"
            >
              <span>Continue to Next Activity</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={onReturnHome}
            className={cn(
              "py-4 px-6 rounded-2xl font-black text-sm uppercase tracking-wider flex items-center justify-center gap-3 transition-all border-2",
              nextActivity 
                ? "flex-1 bg-white border-slate-100 text-slate-600 hover:bg-slate-50"
                : "w-full bg-brand-primary text-white border-transparent hover:scale-[1.01] shadow-lg shadow-brand-primary/20"
            )}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Return to Dashboard</span>
          </button>
        </div>
      </motion.div>
      
      <p className="mt-8 text-[10px] font-black tracking-[0.3em] text-slate-300 uppercase">ART-HEAL THERAPY APPS • COGNITIVE WORKSPACE</p>
    </div>
  );
}

