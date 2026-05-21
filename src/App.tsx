/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Loader2 } from 'lucide-react';
import SplashScreen from './components/SplashScreen';
import WelcomePage from './components/WelcomePage';
import AuthPage from './components/AuthPage';
import HomePage from './components/HomePage';
import CanvasSession from './components/CanvasSession';
import ReflectionPage from './components/ReflectionPage';
import ActivityPicker from './components/ActivityPicker';
import ClosingPage from './components/ClosingPage';
import { View, Reflection, HomeSection } from './types';
import { cn } from './lib/utils';
import { supabase } from './lib/supabase';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('splash');
  const [currentSection, setCurrentSection] = useState<HomeSection>('dashboard');
  const [userName, setUserName] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [showActivityPicker, setShowActivityPicker] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState('');
  const [currentArtwork, setCurrentArtwork] = useState('');
  const [completedActivities, setCompletedActivities] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('art_heal_completed_activities');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isInitializing, setIsInitializing] = useState(true);

  // Premium Access State Tracker
  const [isPremium, setIsPremium] = useState<boolean>(() => {
    return localStorage.getItem('art_heal_premium') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('art_heal_premium', String(isPremium));
  }, [isPremium]);

  useEffect(() => {
    localStorage.setItem('art_heal_completed_activities', JSON.stringify(completedActivities));
  }, [completedActivities]);

  useEffect(() => {
    // Check active sessions and subscribe to auth changes
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUserName(session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Trainee');
        setCurrentView('home');
      }
      setIsInitializing(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUserName(session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Trainee');
        setCurrentView('home');
      } else {
        setUserName('');
        setCurrentView('auth');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSplashComplete = () => {
    if (!userName) setCurrentView('welcome');
    else setCurrentView('home');
  };

  const handleWelcomeNext = () => {
    setCurrentView('auth');
  };

  const handleAuth = (name: string) => {
    setUserName(name);
    setCurrentView('home');
  };

  const handleUpdateProfile = async (name: string) => {
    try {
      const { error } = await supabase.auth.updateUser({
        data: { full_name: name }
      });
      if (error) throw error;
      setUserName(name);
    } catch (err) {
      console.error('Error updating profile:', err);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUserName('');
    setCurrentView('auth');
  };

  const handleStartSession = () => {
    setShowActivityPicker(true);
  };

  const handleActivitySelect = (activity: string) => {
    setSelectedActivity(activity);
    setShowActivityPicker(false);
    setCurrentView('session');
  };

  const handleCanvasComplete = (artworkData: string) => {
    setCurrentArtwork(artworkData);
    setCurrentView('reflection');
  };

  const handleReflectionSave = (reflection: Reflection) => {
    console.log('Session Summary:', {
      user: userName,
      activity: selectedActivity,
      artwork: currentArtwork.substring(0, 50) + '...',
      reflection
    });
    setCompletedActivities(prev => [...new Set([...prev, selectedActivity])]);
    setCurrentView('closing');
  };

  return (
    <div className={cn("min-h-screen relative font-sans transition-colors duration-500", darkMode ? "bg-stone-900 text-stone-100 dark" : "bg-brand-bg text-[#1a1a1a]")}>
      {isInitializing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-bg">
          <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
        </div>
      )}
      <AnimatePresence mode="wait">
        {currentView === 'splash' && (
          <SplashScreen key="splash" onComplete={handleSplashComplete} />
        )}
        {currentView === 'welcome' && (
          <WelcomePage key="welcome" onNext={handleWelcomeNext} />
        )}
        {currentView === 'auth' && (
          <AuthPage key="auth" onAuth={handleAuth} />
        )}
        {currentView === 'home' && (
          <HomePage 
            key="home" 
            userName={userName} 
            onStartSession={handleStartSession} 
            onLogout={handleLogout}
            currentSection={currentSection}
            onNavigate={(section) => setCurrentSection(section)}
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode(!darkMode)}
            onUpdateProfile={handleUpdateProfile}
            isPremium={isPremium}
            setIsPremium={setIsPremium}
            completedActivities={completedActivities}
          />
        )}
        {currentView === 'session' && (
          <CanvasSession 
            key="session"
            activityType={selectedActivity}
            onBack={() => setCurrentView('home')}
            onComplete={handleCanvasComplete}
          />
        )}
        {currentView === 'reflection' && (
          <ReflectionPage 
            key="reflection"
            artworkData={currentArtwork}
            onSave={handleReflectionSave}
          />
        )}
        {currentView === 'closing' && (
          <ClosingPage 
            key="closing"
            onReturnHome={() => setCurrentView('home')}
            currentActivity={selectedActivity}
            onNextActivity={(nextAct) => {
              setSelectedActivity(nextAct);
              setCurrentArtwork('');
              setCurrentView('session');
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showActivityPicker && (
          <ActivityPicker 
            onSelect={handleActivitySelect} 
            onCancel={() => setShowActivityPicker(false)}
            completedActivities={completedActivities}
            isPremium={isPremium}
            onUpgrade={() => {
              setIsPremium(true);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
