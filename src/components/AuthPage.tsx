import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Lock, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface AuthPageProps {
  onAuth: (name: string) => void;
}

export default function AuthPage({ onAuth }: AuthPageProps) {
  const [name, setName] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) onAuth(name);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 gradient-mesh">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="max-w-md w-full glass p-10 md:p-12 rounded-[3.5rem] shadow-[0_30px_70px_-20px_rgba(99,102,241,0.3)] border-white/80"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-brand-primary text-white rounded-2xl flex items-center justify-center font-bold shadow-xl shadow-brand-primary/40 mx-auto mb-6 text-xl">AH</div>
          <h2 className="serif text-4xl font-bold mb-3 text-slate-900 tracking-tight">{isRegister ? 'Join ART-HEAL' : 'Welcome Back'}</h2>
          <p className="text-slate-500 text-base font-medium">
            {isRegister ? 'Start your trainee profile' : 'Access your trainee dashboard'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative group">
            <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full pl-14 pr-6 py-5 bg-slate-50/50 border border-slate-100 rounded-3xl outline-none focus:bg-white focus:border-brand-primary/30 focus:ring-4 focus:ring-brand-primary/5 transition-all text-slate-900 font-medium"
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
            <input
              type="password"
              placeholder="Secure PIN"
              className="w-full pl-14 pr-6 py-5 bg-slate-50/50 border border-slate-100 rounded-3xl outline-none focus:bg-white focus:border-brand-primary/30 focus:ring-4 focus:ring-brand-primary/5 transition-all text-slate-900 font-medium"
            />
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-brand-primary text-white rounded-3xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 shadow-[0_20px_40px_-10px_rgba(99,102,241,0.4)] hover:shadow-[0_20px_40px_-5px_rgba(99,102,241,0.5)] hover:scale-[1.01] active:scale-[0.98] transition-all mt-6"
          >
            {isRegister ? 'Register Now' : 'Access Dashboard'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="mt-10 text-center">
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="text-sm font-bold text-slate-400 hover:text-brand-primary transition-colors uppercase tracking-widest"
          >
            {isRegister ? 'Already registered? Login' : "New trainee? Register here"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
