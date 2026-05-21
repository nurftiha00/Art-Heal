import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Palette, 
  BookOpen, 
  PlusCircle, 
  Settings, 
  History, 
  LogOut,
  TrendingUp,
  Brain,
  Moon,
  Sun,
  Bell,
  ShieldCheck,
  UserCircle,
  ChevronRight,
  Camera
} from 'lucide-react';
import { cn } from '../lib/utils';

interface HomePageProps {
  userName: string;
  onStartSession: () => void;
  onLogout: () => void;
  currentSection: string;
  onNavigate: (section: any) => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
  onUpdateProfile?: (name: string) => void;
}

export default function HomePage({ 
  userName, 
  onStartSession, 
  onLogout, 
  currentSection, 
  onNavigate,
  darkMode,
  onToggleDarkMode,
  onUpdateProfile
}: HomePageProps) {
  const renderContent = () => {
    switch (currentSection) {
      case 'sessions':
        return <SessionsSection />;
      case 'reflections':
        return <ReflectionsSection />;
      case 'training':
        return <TrainingSection />;
      case 'settings':
        return (
          <SettingsSection 
            userName={userName} 
            darkMode={darkMode} 
            onToggleDarkMode={onToggleDarkMode} 
            onUpdateProfile={onUpdateProfile}
            onLogout={onLogout}
          />
        );
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Main Action Card */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={onStartSession}
              className="md:col-span-2 relative group overflow-hidden bg-brand-primary rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-10 text-white shadow-2xl flex flex-col justify-between items-start text-left min-h-[260px] md:min-h-[300px] shadow-brand-primary/20"
            >
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-transform duration-500">
                 <Palette className="w-32 h-32 md:w-48 md:h-48" />
              </div>
              
              <div className="relative z-10">
                <h2 className="serif text-3xl md:text-4xl font-light mb-3 md:mb-4 leading-tight">Start New Expressive<br />Therapy Session</h2>
                <p className="opacity-80 max-w-xs md:max-w-sm mb-6 text-sm md:text-base font-light">Curated art activities designed to facilitate deeper emotional connections.</p>
              </div>
              
              <div className="relative z-10 flex items-center gap-3 bg-white/20 backdrop-blur-sm py-3 px-5 md:px-6 rounded-2xl hover:bg-white/30 transition-colors text-sm md:text-base font-bold uppercase tracking-widest">
                <PlusCircle className="w-5 h-5" />
                <span>Initialize Session</span>
              </div>
            </motion.button>

            {/* Feature Highlights */}
            <div className="space-y-6">
              <FeatureCard 
                icon={<Palette className="text-brand-primary" />} 
                label="Dashboard" 
                title="Dashboard Overview"
                desc="View dashboard overview, see recent activities and progress, and access quick navigation."
                onClick={() => onNavigate('dashboard')}
              />
              <FeatureCard 
                icon={<History className="text-art-blue" />} 
                label="Training Sessions" 
                title="Practice Sessions"
                desc="Open counseling practice sessions, view completed and ongoing activities, and record session progress."
                onClick={() => onNavigate('sessions')}
              />
              <FeatureCard 
                icon={<BookOpen className="text-brand-secondary" />} 
                label="Reflections" 
                title="Reflection Notes"
                desc="Write reflection notes, record emotional responses, and review previous reflections."
                onClick={() => onNavigate('reflections')}
              />
              <FeatureCard 
                icon={<Brain className="text-art-peach" />} 
                label="Training" 
                title="Trainee Guidance"
                desc="Access counseling trainee guidance, practice expressive therapy skills, and learn activity instructions and support materials."
                onClick={() => onNavigate('training')}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex gradient-mesh">
      {/* Bottom Nav for Mobile */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 h-16 glass rounded-2xl border border-white/60 flex items-center justify-around px-4 z-40 shadow-2xl">
        <MobileNavLink icon={<Palette className="w-5 h-5" />} active={currentSection === 'dashboard'} onClick={() => onNavigate('dashboard')} />
        <MobileNavLink icon={<History className="w-5 h-5" />} active={currentSection === 'sessions'} onClick={() => onNavigate('sessions')} />
        <MobileNavLink icon={<PlusCircle className="w-5 h-5" />} onClick={onStartSession} />
        <MobileNavLink icon={<BookOpen className="w-5 h-5" />} active={currentSection === 'reflections'} onClick={() => onNavigate('reflections')} />
        <MobileNavLink icon={<Brain className="w-5 h-5" />} active={currentSection === 'training'} onClick={() => onNavigate('training')} />
      </div>

      {/* Sidebar - Desktop Only */}
      <div className="hidden md:flex w-64 glass border-r border-white/60 flex-col p-4 m-4 rounded-[2rem] shadow-2xl">
        <div className="mb-12 px-4 py-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-primary text-white flex items-center justify-center font-bold shadow-xl shadow-brand-primary/40 text-xl">AH</div>
          <span className="serif text-2xl font-bold text-brand-primary tracking-tight">ART-HEAL</span>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarLink icon={<Palette />} label="Dashboard" active={currentSection === 'dashboard'} onClick={() => onNavigate('dashboard')} />
          <SidebarLink icon={<History />} label="Sessions" active={currentSection === 'sessions'} onClick={() => onNavigate('sessions')} />
          <SidebarLink icon={<PlusCircle />} label="Activities" onClick={onStartSession} />
          <SidebarLink icon={<BookOpen />} label="Reflections" active={currentSection === 'reflections'} onClick={() => onNavigate('reflections')} />
          <SidebarLink icon={<Brain />} label="Training" active={currentSection === 'training'} onClick={() => onNavigate('training')} />
        </nav>

        <div className="pt-4 border-t border-brand-primary/10">
          <SidebarLink icon={<Settings />} label="Settings" active={currentSection === 'settings'} onClick={() => onNavigate('settings')} />
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-brand-secondary/20 text-[#2D2D2D] opacity-60 hover:opacity-100 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 pb-28 md:p-12 overflow-y-auto">
        <header className="flex justify-between items-start mb-12">
          <div>
            <h1 className="serif text-4xl md:text-5xl font-bold mb-2 text-slate-900">
              {currentSection === 'dashboard' ? `Hello, ${userName}` : currentSection.charAt(0).toUpperCase() + currentSection.slice(1)}
            </h1>
            <p className="opacity-60 text-sm md:text-base font-medium text-slate-500">
              {currentSection === 'settings' ? 'Configure your profile and preferences.' : (currentSection === 'dashboard' ? 'Empowering your counseling journey.' : 'Explore and grow through expressive art therapy.')}
            </p>
          </div>
          <button onClick={onLogout} className="md:hidden p-2 text-red-400 hover:text-red-500">
            <LogOut className="w-5 h-5" />
          </button>
          <div 
            onClick={() => onNavigate('settings')}
            className="hidden md:block h-12 w-12 rounded-full border-2 border-brand-primary/20 p-1 cursor-pointer hover:border-brand-primary transition-colors"
          >
             <div className="h-full w-full rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
               {userName[0]}
             </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function SessionsSection() {
  return (
    <div className="space-y-6">
      <div className="glass p-5 md:p-10 rounded-[1.5rem] md:rounded-[3rem] shadow-2xl border-white/80">
        <h3 className="serif text-2xl md:text-3xl mb-4 md:mb-6 font-bold text-slate-900 tracking-tight">Training Sessions</h3>
        <p className="text-sm md:text-base opacity-60 mb-6 md:mb-8 font-medium text-slate-600">Manage counseling practice and session management page. View completed and ongoing activities here.</p>
        
        <div className="overflow-x-auto border border-slate-200 rounded-[1.5rem] shadow-sm bg-white/40">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 text-slate-500 text-xs uppercase font-bold tracking-[0.2em]">
              <tr>
                <th className="px-8 py-5">Date</th>
                <th className="px-8 py-5">Activity</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-5 font-semibold text-slate-900">May 15, 2026</td>
                <td className="px-8 py-5">Name Sketch</td>
                <td className="px-8 py-5"><span className="text-emerald-700 bg-emerald-50 px-4 py-1 rounded-full text-[10px] font-black tracking-widest shadow-sm border border-emerald-100">COMPLETED</span></td>
                <td className="px-8 py-5 text-right font-bold text-slate-900">100%</td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-5 font-semibold text-slate-900">May 14, 2026</td>
                <td className="px-8 py-5">Emotion Wave</td>
                <td className="px-8 py-5"><span className="text-indigo-700 bg-indigo-50 px-4 py-1 rounded-full text-[10px] font-black tracking-widest shadow-sm border border-indigo-100">IN PROGRESS</span></td>
                <td className="px-8 py-5 text-right font-bold text-slate-900">45%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ReflectionsSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
      <div className="glass p-5 md:p-10 rounded-[1.5rem] md:rounded-[3rem] shadow-2xl border-white/80">
        <h3 className="serif text-3xl mb-4 font-bold text-slate-900 tracking-tight">Reflection Notes</h3>
        <p className="text-sm opacity-60 mb-8 font-medium text-slate-600">Write reflection notes, record emotional responses, and review previous reflections to monitor growth.</p>
        
        <div className="space-y-6">
          <textarea 
            placeholder="What did you observe today? How did the client's creative process unfold?"
            className="w-full h-48 bg-white/40 border border-slate-200 rounded-3xl p-6 outline-none focus:border-brand-primary/30 transition-all font-medium text-slate-700 italic shadow-inner"
          />
          <button className="w-full py-5 bg-brand-primary text-white rounded-2xl font-black tracking-widest text-sm shadow-xl shadow-brand-primary/30 hover:scale-[0.99] active:scale-95 transition-all uppercase">
            Save Reflection Record
          </button>
        </div>
      </div>

      <div className="glass p-5 md:p-10 rounded-[1.5rem] md:rounded-[3rem] bg-slate-50/30 shadow-xl border-dashed border-slate-300">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-3 text-brand-primary">
          <BookOpen className="w-6 h-6" />
          Recent Reflections
        </h3>
        <div className="space-y-6">
          <ReflectionCard date="May 15" summary="Client felt relieved after Name Sketch session." />
          <ReflectionCard date="May 12" summary="Explored anxiety through dark colors in Emotion Wave." />
          <ReflectionCard date="May 08" summary="Personal Message activity brought out strong nostalgia." />
        </div>
      </div>
    </div>
  );
}

function ReflectionCard({ date, summary }: { date: string, summary: string }) {
  return (
    <div className="p-5 bg-white/40 rounded-2xl border border-white/60 hover:bg-white transition-all shadow-sm group">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">{date}</span>
        <div className="w-2 h-2 rounded-full bg-brand-primary opacity-40 group-hover:opacity-100 transition-opacity" />
      </div>
      <p className="text-sm font-light italic leading-relaxed opacity-80">{summary}</p>
    </div>
  );
}

function TrainingSection() {
  return (
    <div className="space-y-6 md:space-y-12">
      <div className="p-6 md:p-12 rounded-[2rem] md:rounded-[4rem] bg-gradient-to-br from-indigo-600 via-indigo-500 to-brand-primary text-white border-none relative overflow-hidden shadow-[0_20px_50px_-10px_rgba(99,102,241,0.4)]">
        <div className="absolute top-0 right-0 p-12 opacity-10 hidden sm:block">
          <Brain className="w-72 h-72" />
        </div>
        <div className="relative z-10">
          <h3 className="serif text-3xl md:text-5xl mb-4 md:mb-6 font-bold tracking-tight">Training Guidance</h3>
          <p className="opacity-95 max-w-xl text-sm md:text-xl leading-relaxed font-medium mb-6 md:mb-10 text-indigo-50">Access counseling trainee guidance, practice expressive therapy skills, and learn activity instructions and support materials.</p>
          <button className="bg-white text-brand-primary px-6 sm:px-12 py-3 sm:py-5 rounded-2xl sm:rounded-3xl font-black uppercase tracking-[0.2em] text-xs sm:text-sm hover:shadow-2xl hover:scale-105 active:scale-95 transition-all shadow-xl">
            Explore Modules
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <TrainingModule title="Art Therapy Fundamentals" progress={80} />
        <TrainingModule title="Interpreting Symbolic Content" progress={35} />
        <TrainingModule title="Ethics in Expressive Therapy" progress={0} />
        <TrainingModule title="Facilitating Emotional Release" progress={0} />
      </div>
    </div>
  );
}

function TrainingModule({ title, progress }: { title: string, progress: number }) {
  return (
    <div className="glass p-6 rounded-[2rem] shadow-lg border-white/60">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-bold text-brand-primary text-sm tracking-tight">{title}</h4>
        <span className="text-[10px] font-bold opacity-60">{progress}%</span>
      </div>
      <div className="h-2 bg-white/40 rounded-full overflow-hidden shadow-inner border border-white/60">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-brand-primary shadow-[0_0_10px_rgba(200,182,255,0.5)]" 
        />
      </div>
    </div>
  );
}

function SettingsSection({ 
  userName, 
  darkMode, 
  onToggleDarkMode, 
  onUpdateProfile,
  onLogout
}: { 
  userName: string, 
  darkMode?: boolean, 
  onToggleDarkMode?: () => void,
  onUpdateProfile?: (name: string) => void,
  onLogout: () => void
}) {
  const [tempName, setTempName] = React.useState(userName);

  return (
    <div className="max-w-4xl space-y-8">
      {/* Profile Header */}
      <div className="glass p-5 md:p-8 rounded-[1.5rem] md:rounded-[3rem] flex flex-col md:flex-row items-center gap-6 md:gap-8 shadow-2xl">
        <div className="relative group shrink-0">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white/40 border-4 border-white shadow-xl flex items-center justify-center text-3xl sm:text-4xl font-bold text-brand-primary backdrop-blur-md">
            {userName[0]}
          </div>
          <button className="absolute bottom-0 right-0 p-2 sm:p-3 bg-brand-primary text-white rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all">
            <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <div className="mb-4">
            <label className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40 block mb-1 text-brand-primary">Counseling Trainee</label>
            <input 
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              className="serif text-3xl font-light bg-transparent border-b border-white/60 focus:border-brand-primary outline-none transition-colors w-full md:w-auto"
            />
          </div>
          <button 
            onClick={() => onUpdateProfile?.(tempName)}
            className="text-[10px] font-bold uppercase tracking-widest text-brand-primary bg-white/40 border border-white/60 px-6 py-2 rounded-full hover:bg-brand-primary hover:text-white transition-all shadow-sm"
          >
            Update Profile Information
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Appearance */}
        <SettingsCard title="Appearance" icon={<Palette className="text-brand-primary" />}>
          <div className="flex items-center justify-between p-4 bg-white/40 rounded-2xl">
            <div className="flex items-center gap-3 font-medium opacity-70">
              {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span>{darkMode ? "Dark Mode" : "Light Mode"}</span>
            </div>
            <button 
              onClick={onToggleDarkMode}
              className={cn(
                "w-12 h-6 rounded-full relative transition-colors duration-300",
                darkMode ? "bg-brand-primary" : "bg-stone-300"
              )}
            >
              <div className={cn(
                "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300",
                darkMode ? "translate-x-7" : "translate-x-1"
              )} />
            </button>
          </div>
        </SettingsCard>

        {/* Notifications */}
        <SettingsCard title="Notifications" icon={<Bell className="text-blue-500" />}>
          <div className="space-y-3">
            <ToggleOption label="Session Reminders" defaultChecked />
            <ToggleOption label="Training Updates" defaultChecked />
            <ToggleOption label="Community Feedback" />
          </div>
        </SettingsCard>

        {/* Privacy & Security */}
        <SettingsCard title="Privacy & Security" icon={<ShieldCheck className="text-green-600" />}>
           <div className="space-y-2">
              <SettingsAction label="Change Secure PIN" />
              <SettingsAction label="Two-Factor Authentication" />
              <SettingsAction label="Data Management" />
           </div>
        </SettingsCard>

         {/* Account */}
         <SettingsCard title="Account" icon={<UserCircle className="text-purple-500" />}>
           <div className="space-y-2">
              <SettingsAction label="Manage Subscription" />
              <SettingsAction label="Export My Data" />
              <button 
                onClick={onLogout}
                className="w-full text-left p-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors font-medium text-sm"
              >
                Logout from Device
              </button>
           </div>
        </SettingsCard>
      </div>
    </div>
  );
}

function SettingsCard({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) {
  return (
    <div className="glass p-5 sm:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-xl border-white/60">
      <div className="flex items-center gap-3 mb-6">
         <div className="p-2.5 bg-white/60 rounded-xl shadow-sm backdrop-blur-md">{icon}</div>
         <h4 className="font-bold text-brand-primary uppercase tracking-widest text-xs">{title}</h4>
      </div>
      {children}
    </div>
  );
}

function ToggleOption({ label, defaultChecked = false }: { label: string, defaultChecked?: boolean }) {
  const [checked, setChecked] = React.useState(defaultChecked);
  return (
    <div className="flex items-center justify-between p-3 bg-white/20 rounded-xl">
      <span className="text-sm font-medium opacity-70">{label}</span>
      <button 
        onClick={() => setChecked(!checked)}
        className={cn(
          "w-10 h-5 rounded-full relative transition-colors",
          checked ? "bg-brand-primary" : "bg-stone-200"
        )}
      >
        <div className={cn(
          "absolute top-1 w-3 h-3 bg-white rounded-full transition-transform",
          checked ? "translate-x-6" : "translate-x-1"
        )} />
      </button>
    </div>
  );
}

function SettingsAction({ label }: { label: string }) {
  return (
    <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/40 transition-all group">
      <span className="text-sm font-medium opacity-70 group-hover:opacity-100">{label}</span>
      <ChevronRight className="w-4 h-4 opacity-20 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
    </button>
  );
}

function MobileNavLink({ icon, active = false, onClick }: { icon: React.ReactNode, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "p-2 rounded-xl transition-all",
        active ? "bg-brand-primary text-white shadow-lg shadow-brand-primary/30 scale-110" : "text-brand-primary/40"
      )}
    >
      {icon}
    </button>
  );
}

function FeatureCard({ icon, label, title, desc, onClick }: { icon: React.ReactNode, label: string, title: string, desc: string, onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="glass p-6 rounded-[2.5rem] group hover:border-brand-primary/20 transition-all cursor-pointer shadow-xl border-white/60"
    >
      <div className="flex items-center gap-3 mb-4">
         <div className="p-2.5 bg-white/60 rounded-xl shadow-sm group-hover:scale-110 transition-transform backdrop-blur-md">{icon}</div>
         <span className="text-[10px] uppercase tracking-widest opacity-50 font-bold">{label}</span>
      </div>
      <h3 className="font-bold text-brand-primary mb-1 tracking-tight">{title}</h3>
      <p className="text-xs opacity-60 leading-relaxed font-light">{desc}</p>
    </div>
  );
}

function SidebarLink({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 p-3 rounded-2xl transition-all font-medium",
        active 
          ? "bg-brand-primary text-white shadow-lg shadow-brand-primary/30 scale-[1.02]" 
          : "hover:bg-white/40 text-[#2D2D2D]/60 hover:text-brand-primary"
      )}
    >
      <span className={cn("w-5 h-5", active ? "text-white" : "text-brand-primary/60")}>{icon}</span>
      <span>{label}</span>
    </button>
  );
}
