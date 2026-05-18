/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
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

export default function App() {
  const [currentView, setCurrentView] = useState<View>('splash');
  const [currentSection, setCurrentSection] = useState<HomeSection>('dashboard');
  const [userName, setUserName] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [showActivityPicker, setShowActivityPicker] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState('');
  const [currentArtwork, setCurrentArtwork] = useState('');
  const [completedActivities, setCompletedActivities] = useState<string[]>([]);

  const handleSplashComplete = () => {
    setCurrentView('welcome');
  };

  const handleWelcomeNext = () => {
    setCurrentView('auth');
  };

  const handleAuth = (name: string) => {
    setUserName(name);
    setCurrentView('home');
  };

  const handleUpdateProfile = (name: string) => {
    setUserName(name);
  };

  const handleLogout = () => {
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
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showActivityPicker && (
          <ActivityPicker 
            onSelect={handleActivitySelect} 
            onCancel={() => setShowActivityPicker(false)}
            completedActivities={completedActivities}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
