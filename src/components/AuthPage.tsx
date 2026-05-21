import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Lock, ArrowRight, Mail, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { supabase } from '../lib/supabase';

interface AuthPageProps {
  onAuth: (name: string) => void;
}

export default function AuthPage({ onAuth }: AuthPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (isRegister) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
            },
          },
        });

        if (signUpError) throw signUpError;
        if (data.user) {
          onAuth(name || data.user.email?.split('@')[0] || 'Trainee');
        }
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) throw signInError;
        if (data.user) {
          onAuth(data.user.user_metadata?.full_name || data.user.email?.split('@')[0] || 'Trainee');
        }
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, error: guestError } = await supabase.auth.signInAnonymously();
      if (guestError) throw guestError;
      if (data.user) {
        onAuth('Guest Trainee');
      }
    } catch (err: any) {
      setError(err.message || 'Guest login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 gradient-mesh">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="max-w-md w-full glass p-6 sm:p-10 md:p-12 rounded-[2rem] sm:rounded-[3rem] md:rounded-[3.5rem] shadow-[0_30px_70px_-20px_rgba(99,102,241,0.3)] border-white/80"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-brand-primary text-white rounded-2xl flex items-center justify-center font-bold shadow-xl shadow-brand-primary/40 mx-auto mb-6 text-xl">AH</div>
          <h2 className="serif text-4xl font-bold mb-3 text-slate-900 tracking-tight">{isRegister ? 'Join ART-HEAL' : 'Welcome Back'}</h2>
          <p className="text-slate-500 text-base font-medium">
            {isRegister ? 'Start your trainee profile' : 'Access your trainee dashboard'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-medium"
            >
              {error}
            </motion.div>
          )}

          {isRegister && (
            <div className="relative group">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required={isRegister}
                className="w-full pl-14 pr-6 py-5 bg-slate-50/50 border border-slate-100 rounded-3xl outline-none focus:bg-white focus:border-brand-primary/30 focus:ring-4 focus:ring-brand-primary/5 transition-all text-slate-900 font-medium"
              />
            </div>
          )}

          <div className="relative group">
            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-14 pr-6 py-5 bg-slate-50/50 border border-slate-100 rounded-3xl outline-none focus:bg-white focus:border-brand-primary/30 focus:ring-4 focus:ring-brand-primary/5 transition-all text-slate-900 font-medium"
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-14 pr-6 py-5 bg-slate-50/50 border border-slate-100 rounded-3xl outline-none focus:bg-white focus:border-brand-primary/30 focus:ring-4 focus:ring-brand-primary/5 transition-all text-slate-900 font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-5 bg-brand-primary text-white rounded-3xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 shadow-[0_20px_40px_-10px_rgba(99,102,241,0.4)] hover:shadow-[0_20px_40px_-5px_rgba(99,102,241,0.5)] hover:scale-[1.01] active:scale-[0.98] transition-all mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isRegister ? 'Register Now' : 'Access Dashboard')}
            {!isLoading && <ArrowRight className="w-5 h-5" />}
          </button>

          {!isRegister && (
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-slate-400 font-bold tracking-widest">Or</span>
              </div>
            </div>
          )}

          {!isRegister && (
            <button
              type="button"
              onClick={handleGuestLogin}
              disabled={isLoading}
              className="w-full py-4 bg-white border-2 border-slate-100 text-slate-600 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-slate-50 transition-all disabled:opacity-50"
            >
              Continue as Guest
            </button>
          )}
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
