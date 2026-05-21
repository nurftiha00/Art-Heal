import React, { useState, useEffect } from 'react';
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
  Wind,
  RefreshCcw,
  UserCircle,
  ChevronRight,
  Camera,
  Users,
  Award,
  Lock,
  Download,
  Sparkles,
  MessageSquare,
  Share2,
  Trash2,
  CheckCircle2,
  HelpCircle,
  Clock,
  Printer
} from 'lucide-react';
import { cn } from '../lib/utils';
import { HomeSection } from '../types';

interface HomePageProps {
  userName: string;
  onStartSession: () => void;
  onLogout: () => void;
  currentSection: HomeSection;
  onNavigate: (section: HomeSection) => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
  onUpdateProfile?: (name: string) => void;
  isPremium?: boolean;
  setIsPremium?: (val: boolean) => void;
  completedActivities?: string[];
}

// Initial peer community posts for clinical realism
const INITIAL_COMMUNITY_POSTS = [
  {
    id: 'post-1',
    author: 'Trainee Clara S.',
    avatar: 'C',
    activity: 'Emotion Wave',
    text: 'Completed this exercise today with an anxious adolescent client. The bilateral alternate coloring helped them move from highly defensive posture into verbal processing of family themes. Noticeable pulse deceleration reported at closing state.',
    likes: 8,
    comments: 3,
    sharedArt: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    time: '2 hours ago'
  },
  {
    id: 'post-2',
    author: 'Trainee Arthur K.',
    avatar: 'A',
    activity: 'Name Sketch',
    text: 'Used dark graphite and continuous circles in my own Name Sketch self-evaluation. Found that resisting color was a critical defensive mechanism protecting against personal vulnerability. Excellent peer learning exercise!',
    likes: 12,
    comments: 5,
    sharedArt: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    time: '5 hours ago'
  }
];

export default function HomePage({ 
  userName, 
  onStartSession, 
  onLogout, 
  currentSection, 
  onNavigate,
  darkMode,
  onToggleDarkMode,
  onUpdateProfile,
  isPremium = false,
  setIsPremium,
  completedActivities = []
}: HomePageProps) {
  
  // Local persistence for dynamic journal notes & community sharing
  const [reflections, setReflections] = useState<{date: string, summary: string}[]>(() => {
    const saved = localStorage.getItem('art_heal_reflections');
    return saved ? JSON.parse(saved) : [
      { date: "May 15, 2026", summary: "Completed Name Sketch. Client explored defensive ego barriers using highly geometric text borders." },
      { date: "May 12, 2026", summary: "Completed Emotion Wave. Dark blue gradients traced client anxiety with remarkable sensory alignment." },
      { date: "May 08, 2026", summary: "Explored nostalgia triggers. Warm oranges and peach strokes allowed rapid access to childhood roots." }
    ];
  });

  const [newReflectionText, setNewReflectionText] = useState('');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [communityPosts, setCommunityPosts] = useState(INITIAL_COMMUNITY_POSTS);

  useEffect(() => {
    localStorage.setItem('art_heal_reflections', JSON.stringify(reflections));
  }, [reflections]);

  const handleSaveReflection = () => {
    if (!newReflectionText.trim()) return;
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    const newRecord = { date: today, summary: newReflectionText.trim() };
    setReflections(prev => [newRecord, ...prev]);
    setNewReflectionText('');
  };

  const handlePostReflectionToCommunity = (text: string) => {
    const newPost = {
      id: `post-${Date.now()}`,
      author: `${userName} (You)`,
      avatar: userName[0]?.toUpperCase() || 'T',
      activity: 'Direct Clinical Observation',
      text: text,
      likes: 1,
      comments: 0,
      sharedArt: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      time: 'Just now'
    };
    setCommunityPosts(prev => [newPost, ...prev]);
    onNavigate('community');
  };

  // Safe client-side code to generate live worksheet text downloads on-the-fly
  const handleDownloadWorksheet = (title: string, templateBody: string) => {
    const blob = new Blob([templateBody], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.toLowerCase().replace(/\s+/g, '_')}_worksheet.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderContent = () => {
    switch (currentSection) {
      case 'sessions':
        return <SessionsSection completedActivities={completedActivities} isPremium={isPremium} onNavigate={onNavigate} onUpgrade={() => setIsPremium?.(true)} />;
      case 'reflections':
        return (
          <ReflectionsTab 
            reflections={reflections} 
            newReflectionText={newReflectionText} 
            setNewReflectionText={setNewReflectionText} 
            handleSaveReflection={handleSaveReflection}
            handlePostReflectionToCommunity={handlePostReflectionToCommunity}
            isPremium={isPremium}
            onUpgrade={() => setIsPremium?.(true)}
          />
        );
      case 'training':
        return <TrainingTab isPremium={isPremium} handleDownloadWorksheet={handleDownloadWorksheet} onUpgrade={() => setIsPremium?.(true)} />;
      case 'community':
        return <CommunityTab posts={communityPosts} setPosts={setCommunityPosts} onStartSession={onStartSession} userName={userName} />;
      case 'certificates':
        return <CertificatesTab completedActivities={completedActivities} reflections={reflections} userName={userName} />;
      case 'settings':
        return (
          <SettingsSection 
            userName={userName} 
            darkMode={darkMode} 
            onToggleDarkMode={onToggleDarkMode} 
            onUpdateProfile={onUpdateProfile}
            onLogout={onLogout}
            isPremium={isPremium}
            setIsPremium={setIsPremium}
            completedActivities={completedActivities}
            reflections={reflections}
          />
        );
      default:
        return (
          <DashboardMain 
            userName={userName} 
            onStartSession={onStartSession} 
            completedActivities={completedActivities} 
            reflections={reflections} 
            onNavigate={onNavigate} 
            isPremium={isPremium}
            setIsPremium={setIsPremium}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex gradient-mesh">
      {/* Mobile Top Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 glass border-b border-white/60 flex items-center justify-between px-6 z-40 bg-white/45">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-primary text-white flex items-center justify-center font-bold text-sm shadow-md shadow-brand-primary/20">AH</div>
          <span className="serif text-lg font-black text-brand-primary uppercase tracking-wider">Art-Heal</span>
        </div>
        <div className="flex items-center gap-3">
          {isPremium ? (
             <span className="bg-indigo-600 text-white text-[8px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full shadow-sm">Premium</span>
          ) : (
             <button 
               onClick={() => setIsPremium?.(true)}
               className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-[8px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md"
             >
               <Sparkles className="w-2.5 h-2.5" />
               Upgrade
             </button>
          )}
          <button onClick={() => onNavigate('settings')} className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-xs uppercase border border-brand-primary/20">
            {userName[0]}
          </button>
        </div>
      </div>

      {/* Floating Bottom Navigation bar for Mobile */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 h-16 glass rounded-2xl border border-white/60 flex items-center justify-around px-2 z-40 shadow-2xl bg-white/70">
        <MobileNavLink icon={<Palette className="w-4 h-4" />} active={currentSection === 'dashboard'} onClick={() => onNavigate('dashboard')} label="Home" />
        <MobileNavLink icon={<History className="w-4 h-4" />} active={currentSection === 'sessions'} onClick={() => onNavigate('sessions')} label="Sessions" />
        <MobileNavLink icon={<PlusCircle className="w-5 h-5 text-indigo-700" />} onClick={onStartSession} label="Draw" />
        <MobileNavLink icon={<BookOpen className="w-4 h-4" />} active={currentSection === 'reflections'} onClick={() => onNavigate('reflections')} label="Journal" />
        <MobileNavLink icon={<Users className="w-4 h-4" />} active={currentSection === 'community'} onClick={() => onNavigate('community')} label="Peers" />
        <MobileNavLink icon={<Award className="w-4 h-4" />} active={currentSection === 'certificates'} onClick={() => onNavigate('certificates')} label="Award" />
      </div>

      {/* Sidebar - Desktop Only */}
      <div className="hidden md:flex w-64 glass border-r border-white/60 flex-col p-4 m-4 rounded-[2rem] shadow-2xl shrink-0">
        <div className="mb-8 px-4 py-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-primary text-white flex items-center justify-center font-bold shadow-xl shadow-brand-primary/40 text-xl">AH</div>
          <div>
            <span className="serif text-2xl font-bold text-brand-primary tracking-tight block">ART-HEAL</span>
            {isPremium ? (
              <span className="inline-flex items-center gap-1 bg-indigo-600 text-white font-extrabold text-[8px] uppercase tracking-widest px-2 py-0.5 rounded-full mt-0.5 shadow-sm">
                <Sparkles className="w-2 h-2" /> Premium Pro
              </span>
            ) : (
              <span className="inline-block text-[8px] text-slate-400 font-extrabold uppercase tracking-widest bg-slate-100 px-2 py-0.5 rounded-full mt-0.5">
                Standard Tier
              </span>
            )}
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarLink icon={<Palette className="w-5 h-5" />} label="Dashboard" active={currentSection === 'dashboard'} onClick={() => onNavigate('dashboard')} />
          <SidebarLink icon={<History className="w-5 h-5" />} label="Practice Sessions" active={currentSection === 'sessions'} onClick={() => onNavigate('sessions')} />
          <SidebarLink icon={<PlusCircle className="w-5 h-5" />} label="Art Activities" onClick={onStartSession} />
          <SidebarLink icon={<BookOpen className="w-5 h-5" />} label="Reflection Journal" active={currentSection === 'reflections'} onClick={() => onNavigate('reflections')} />
          <SidebarLink icon={<Brain className="w-5 h-5" />} label="Training Guidance" active={currentSection === 'training'} onClick={() => onNavigate('training')} />
          <SidebarLink icon={<Users className="w-5 h-5" />} label="Trainee Community" active={currentSection === 'community'} onClick={() => onNavigate('community')} />
          <SidebarLink icon={<Award className="w-5 h-5" />} label="Certificates Room" active={currentSection === 'certificates'} onClick={() => onNavigate('certificates')} />
        </nav>

        <div className="pt-4 border-t border-brand-primary/10">
          <SidebarLink icon={<Settings className="w-5 h-5" />} label="Settings & License" active={currentSection === 'settings'} onClick={() => onNavigate('settings')} />
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 text-slate-700 opacity-60 hover:opacity-100 transition-colors"
          >
            <LogOut className="w-5 h-5 text-red-500" />
            <span className="font-bold text-sm text-[11px] uppercase tracking-wider">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 p-4 pt-20 sm:p-6 md:p-12 pb-28 md:pb-12 overflow-y-auto">
        <header className="hidden md:flex justify-between items-start mb-10 pb-6 border-b border-white/50">
          <div>
            <h1 className="serif text-4xl md:text-5xl font-extrabold mb-2 text-slate-900 tracking-tight leading-tight">
              {currentSection === 'dashboard' ? `Welcome back, ${userName}` : currentSection.toUpperCase()}
            </h1>
            <p className="opacity-70 text-sm font-semibold text-slate-500">
              {currentSection === 'settings' ? 'Configure clinical profiles, subscription levels, and accredited badges.' : 
               currentSection === 'dashboard' ? 'Empelling professional expressive art training indicators.' : 
               currentSection === 'community' ? 'Collaborate with fellow counseling practitioners in secure workspace.' :
               'Access clinical templates, evaluation criteria, and completion milestones.'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            {!isPremium && (
              <button 
                onClick={() => setIsPremium?.(true)}
                className="bg-gradient-to-r from-indigo-600 to-brand-primary hover:from-indigo-500 hover:to-indigo-400 text-white text-xs font-black uppercase tracking-widest px-5 py-3 rounded-2xl flex items-center gap-2 shadow-lg shadow-indigo-600/10 cursor-pointer active:scale-95 transition-transform"
              >
                <Sparkles className="w-4 h-4" />
                Unlock Premium Suite
              </button>
            )}
            <div 
              onClick={() => onNavigate('settings')}
              className="h-12 w-12 rounded-full border-2 border-brand-primary/20 p-0.5 cursor-pointer hover:border-brand-primary transition-colors flex items-center justify-center bg-white"
            >
               <div className="h-full w-full rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-black text-sm uppercase">
                 {userName[0]}
               </div>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

/* ==========================================================================
     DASHBOARD VIEW: High Fidelity Metrics, Badge Progress, Peer Spotlights
   ========================================================================== */
function DashboardMain({ 
  userName, 
  onStartSession, 
  completedActivities, 
  reflections, 
  onNavigate, 
  isPremium,
  setIsPremium 
}: { 
  userName: string, 
  onStartSession: () => void, 
  completedActivities: string[], 
  reflections: any[], 
  onNavigate: (section: HomeSection) => void,
  isPremium: boolean,
  setIsPremium: (val: boolean) => void
}) {

  // Metrics calculations
  const totalActivities = 4;
  const standardCompletions = completedActivities.filter(c => ['Name Sketch', 'Emotion Wave', 'Personal Message', 'Rebuild'].includes(c)).length;
  const progressPercent = Math.round((standardCompletions / totalActivities) * 100);
  const isEligibleForCertificate = standardCompletions >= 3 && reflections.length >= 1;

  return (
    <div className="space-y-8 text-left">
      
      {/* Alert block for Premium Promotion */}
      {!isPremium && (
         <div className="p-5 rounded-3xl bg-amber-50 border border-amber-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-amber-100 rounded-2xl text-amber-800">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-black text-amber-800 uppercase tracking-widest">Upgrade Available • Clinical Specialist Trial Account</span>
                <p className="text-xs text-amber-950 font-semibold mt-1 leading-relaxed">
                  Join the clinical level. Unlock <strong>Advanced Therapy Modules</strong> (Symbolic / Bilat drawing), <strong>exclusive therapy worksheets</strong>, and customizable templates.
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsPremium(true)}
              className="bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-[10px] uppercase tracking-widest px-5 py-3 rounded-xl shrink-0 cursor-pointer text-center"
            >
              1-Click Upgrade Trial
            </button>
         </div>
      )}

      {/* Main Action Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <motion.div
          whileTap={{ scale: 0.99 }}
          onClick={onStartSession}
          className="lg:col-span-8 relative group overflow-hidden bg-brand-primary rounded-[2.5rem] p-8 md:p-10 text-white shadow-2xl flex flex-col justify-between items-start text-left min-h-[240px] md:min-h-[280px] shadow-brand-primary/20 cursor-pointer"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
             <Palette className="w-36 h-36 md:w-56 md:h-56" />
          </div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 bg-white/20 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
              <Palette className="w-3 h-3" />
              Expressive Clinical Space
            </div>
            <h2 className="serif text-3xl md:text-4xl font-extrabold mb-3 leading-tight tracking-tight">Start New Practice Session</h2>
            <p className="opacity-90 max-w-sm text-xs sm:text-sm font-semibold mb-6">Explore drawing exercises used to facilitate deeper client diagnostic insight.</p>
          </div>
          
          <div className="relative z-10 flex items-center gap-3 bg-white text-brand-primary py-3 px-6 rounded-2xl hover:bg-brand-bg transition-colors text-xs font-black uppercase tracking-widest shadow-lg">
            <PlusCircle className="w-4 h-4" />
            <span>Launch Canvas Stage</span>
          </div>
        </motion.div>

        {/* Certificate Progress Bar Card */}
        <div className="lg:col-span-4 glass p-6 rounded-[2.5rem] border-white/80 shadow-xl flex flex-col justify-between relative overflow-hidden bg-white/40">
           <div>
             <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#2D2D2D]/60 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-indigo-700" /> Professional Progress
                </span>
                <span className="text-xs font-bold text-slate-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                  {progressPercent}% Complete
                </span>
             </div>
             <p className="serif text-xl font-bold text-slate-900 leading-snug">Certificate of Completion Tracker</p>
             <p className="text-[11px] text-slate-500 font-semibold mt-1 leading-relaxed">
               Accredit 3 practice drawing entries and 1 reflection notes index to unlock.
             </p>

             <div className="space-y-2 mt-4">
               <div className="flex justify-between text-[10px] font-black text-slate-600 uppercase">
                  <span>Completed Activities</span>
                  <span>{standardCompletions} / 3</span>
               </div>
               <div className="h-2.5 bg-slate-100 border border-white/80 rounded-full overflow-hidden">
                 <div className="h-full bg-brand-primary rounded-full transition-all duration-500" style={{ width: `${Math.min(100, (standardCompletions/3)*100)}%` }} />
               </div>
             </div>
           </div>

           <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
              {isEligibleForCertificate ? (
                <div className="flex flex-col w-full">
                  <span className="text-[9px] font-extrabold text-emerald-700 uppercase tracking-widest mb-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Credential Ready to Claim!
                  </span>
                  <button 
                    onClick={() => onNavigate('certificates')}
                    className="w-full py-2.5 bg-[#1B1F3B] hover:bg-slate-800 text-white font-extrabold text-[10px] uppercase tracking-widest rounded-xl transition-all shadow-md text-center"
                  >
                    View Official Certificate
                  </button>
                </div>
              ) : (
                <div className="text-left w-full space-y-2">
                  <span className="block text-[9px] font-extrabold text-indigo-600 uppercase tracking-widest">Earn digital training completion badge</span>
                  <p className="text-[10px] font-bold text-slate-400">Finish at least {3 - standardCompletions} more modules to unlock.</p>
                </div>
              )}
           </div>
        </div>
      </div>

      {/* Progress & Achievement badges */}
      <div className="glass p-6 md:p-8 rounded-[2rem] border-white/80 bg-white/40 shadow-sm relative text-left">
         <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="serif text-xl sm:text-2xl font-bold text-slate-900">Clinical Skill Achievements</h3>
              <p className="text-xs text-slate-500 font-medium">Verify counseling trainee progress through developmental milestones.</p>
            </div>
            <button 
              onClick={() => onNavigate('certificates')}
              className="text-xs text-brand-primary font-black uppercase tracking-widest flex items-center gap-1 hover:underline"
            >
              Badge Room <ChevronRight className="w-4 h-4" />
            </button>
         </div>

         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           <BadgeCard icon="🌸" title="Identity Explorer" locked={standardCompletions < 1} tip="Complete Name Sketch module" />
           <BadgeCard icon="🌊" title="Fluid Empathy" locked={standardCompletions < 2} tip="Complete Emotion Wave module" />
           <BadgeCard icon="🔠" title="Symbol Mapper" locked={!isPremium} tip="Requires Premium Badge" />
           <BadgeCard icon="🧠" title="Clinical Scholar" locked={!isEligibleForCertificate} tip="Review Certificate Status" />
         </div>
      </div>

      {/* Bottom Row - Peer Spotlight & Downloads teaser */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
         {/* Peer Activity Feed Teaser */}
         <div className="lg:col-span-7 glass p-6 md:p-8 rounded-[2rem] border-white/80 bg-white/40 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                 <h4 className="serif text-xl font-bold text-slate-950 flex items-center gap-2">
                   <Users className="w-5 h-5 text-indigo-600" />
                   Trainee Peer Community Spotlights
                 </h4>
                 <span className="text-[9px] bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-black tracking-widest">Active Boards</span>
              </div>
              
              <div className="space-y-4 my-2">
                 {INITIAL_COMMUNITY_POSTS.slice(0, 1).map((item) => (
                    <div key={item.id} className="p-4 bg-white/60 border border-slate-100 rounded-2xl flex gap-3 text-left">
                       <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-extrabold flex items-center justify-center text-sm shrink-0 uppercase">
                          {item.avatar}
                       </div>
                       <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                             <span className="font-bold text-slate-900 text-xs">{item.author}</span>
                             <span className="text-[9px] text-[#2D2D2D]/40 font-bold uppercase">{item.time}</span>
                          </div>
                          <span className="text-[9px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider mb-2 inline-block">
                             Practiced {item.activity}
                          </span>
                          <p className="text-xs text-slate-700 font-semibold leading-relaxed line-clamp-2 italic">
                            "{item.text}"
                          </p>
                       </div>
                    </div>
                 ))}
              </div>
            </div>

            <button 
              onClick={() => onNavigate('community')}
              className="w-full mt-4 py-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-black uppercase tracking-widest rounded-2xl transition-all text-center flex items-center justify-center gap-2"
            >
              <Users className="w-4 h-4" />
              Enter Peer Support & Community Discussion Space
            </button>
         </div>

         {/* Premium Resource tease card */}
         <div className="lg:col-span-5 glass p-6 md:p-8 rounded-[2rem] border-white/80 bg-white/40 shadow-sm flex flex-col justify-between">
           <div>
             <h4 className="serif text-xl font-bold text-slate-950 flex items-center gap-2 mb-2">
               <Download className="w-5 h-5 text-indigo-600" /> Download Resource Center
             </h4>
             <p className="text-xs font-semibold text-slate-500 leading-relaxed mb-4">
                Clinical template worksheets, diagnostic guides, and activity reflection packs on demand.
             </p>

             <div className="space-y-2 mb-4">
                <TeaserResource label="Cognitive Art Therapy Worksheet.md" />
                <TeaserResource label="Client Symbolism Translation Handout.md" />
                <TeaserResource label="Child Expressive Observation Sheet.md" premiumRequired={!isPremium} />
             </div>
           </div>

           <button 
             onClick={() => onNavigate('training')}
             className="w-full py-3 bg-brand-primary/10 hover:bg-brand-primary/25 border border-brand-primary/20 text-brand-primary text-xs font-black uppercase tracking-widest rounded-2xl transition-all text-center"
           >
             Go to Download Center
           </button>
         </div>
      </div>
    </div>
  );
}

function TeaserResource({ label, premiumRequired = false }: { label: string, premiumRequired?: boolean }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white/50 rounded-xl border border-slate-100">
      <span className="text-[11px] font-bold text-slate-700 truncate max-w-[200px]">{label}</span>
      {premiumRequired ? (
         <Lock className="w-3.5 h-3.5 text-amber-600" />
      ) : (
         <Download className="w-3.5 h-3.5 text-indigo-600" />
      )}
    </div>
  );
}

function BadgeCard({ icon, title, locked, tip }: { icon: string, title: string, locked: boolean, tip: string }) {
  return (
    <div className={cn(
      "p-4 rounded-2xl border flex flex-col items-center justify-center text-center transition-all shadow-sm",
      locked 
        ? "bg-slate-50/50 border-slate-100/50 opacity-40 grayscale" 
        : "bg-white border-white border-2 hover:shadow-md"
    )}>
       <span className="text-3xl mb-2">{icon}</span>
       <span className="text-xs font-black text-slate-900 tracking-tight block uppercase text-center leading-none">{title}</span>
       <span className="text-[9px] text-[#2D2D2D]/50 font-bold uppercase mt-1 text-center truncate w-full">{locked ? tip : 'Active'}</span>
    </div>
  );
}

/* ==========================================================================
     SESSIONS TAB: Clinical practice session tables and Locks for Premium
   ========================================================================== */
function SessionsSection({ completedActivities, isPremium, onNavigate, onUpgrade }: { completedActivities: string[], isPremium: boolean, onNavigate: (section: HomeSection) => void, onUpgrade: () => void }) {
  
  const standardExercises = [
    { title: 'Name Sketch Activity', duration: '15 mins', key: 'Name Sketch' },
    { title: 'Emotion Wave Activity', duration: '20 mins', key: 'Emotion Wave' },
    { title: 'Personal Message Activity', duration: '25 mins', key: 'Personal Message' },
    { title: 'Rebuild Object Exercise', duration: '30 mins', key: 'Rebuild' },
  ];

  const premiumExercises = [
    { title: 'Specialized Symbolic Mapping Session', duration: '40 mins', key: 'Symbolic Integration' },
    { title: 'Bilateral alternate Brain Balance Exercise', duration: '45 mins', key: 'Bilateral Integration' },
  ];

  return (
    <div className="space-y-8 text-left">
      <div className="glass p-5 md:p-8 rounded-[2.5rem] shadow-xl border-white/80 bg-white/40">
        <h3 className="serif text-3xl mb-3 font-bold text-slate-900 tracking-tight">Active Counseling Practice Activities</h3>
        <p className="text-xs sm:text-sm font-semibold opacity-75 mb-6 text-slate-600">
          Access professional counseling trainee drawing stages. Standard modules can be checked below; advanced modules unlock under trial keys.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {standardExercises.map(ex => {
            const done = completedActivities.includes(ex.key);
            
            // Map keys of activities to icons & colors
            let icon = <Palette className="w-5 h-5 text-indigo-600" />;
            let colorClass = "bg-indigo-50/60 text-indigo-600 border-indigo-100/80";
            let desc = "Explore early identity integration, ego boundaries, and client self-presence through creative drawing.";
            
            if (ex.key === 'Emotion Wave') {
              icon = <Wind className="w-5 h-5 text-pink-600" />;
              colorClass = "bg-pink-50/60 text-pink-600 border-pink-100/80";
              desc = "Traces fluid emotional fluctuations, stress curves, and active client defensive release structures.";
            } else if (ex.key === 'Personal Message') {
              icon = <MessageSquare className="w-5 h-5 text-amber-600" />;
              colorClass = "bg-amber-50/60 text-amber-600 border-amber-100/80";
              desc = "Examines early abstract symbol mapping and communication blocks using deep clinical color indicators.";
            } else if (ex.key === 'Rebuild') {
              icon = <RefreshCcw className="w-5 h-5 text-emerald-600" />;
              colorClass = "bg-emerald-50/60 text-emerald-600 border-emerald-100/80";
              desc = "Catalyzes emotional remodeling, resolution of trauma fractures, and cognitive reconstruction.";
            }

            return (
              <div 
                key={ex.key} 
                className={cn(
                  "p-6 rounded-[2rem] border transition-all duration-300 relative flex flex-col justify-between min-h-[260px] bg-white group",
                  done 
                    ? "border-emerald-200 bg-emerald-50/5 hover:shadow-lg"
                    : "border-slate-100 hover:border-indigo-100 hover:shadow-lg shadow-sm"
                )}
              >
                <div>
                  {/* Card Status & Duration Row */}
                  <div className="flex justify-between items-center gap-3 mb-4">
                    <div className={cn("p-2.5 rounded-2xl flex items-center justify-center shrink-0 border shadow-sm", colorClass)}>
                       {icon}
                    </div>
                    
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase border inline-flex items-center gap-1 shrink-0",
                      done 
                        ? "bg-emerald-50/70 text-emerald-700 border-emerald-100 shadow-inner" 
                        : "bg-amber-50/70 text-amber-805 text-amber-800 border-amber-100 shadow-inner"
                    )}>
                      {done ? (
                        <>
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
                          Done
                        </>
                      ) : (
                        <>
                          <Clock className="w-2.5 h-2.5 text-amber-500" />
                          Pending
                        </>
                      )}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h4 className="serif text-lg font-bold text-slate-900 mb-2 leading-tight group-hover:text-indigo-950 transition-colors">
                    {ex.title}
                  </h4>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed mb-4 line-clamp-3">
                    {desc}
                  </p>
                </div>

                {/* Footer Section */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-600 bg-slate-50 px-2.5 py-1 rounded-xl border border-slate-100">
                    <Clock className="w-3.5 h-3.5 opacity-60 text-slate-700" />
                    <span>{ex.duration}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {done ? (
                      <span className="text-[9px] font-black tracking-wider uppercase text-emerald-700 bg-emerald-50/80 border border-emerald-100 px-2.5 py-1 rounded-xl">
                        Qualified
                      </span>
                    ) : (
                      <button
                        onClick={() => onNavigate('dashboard')}
                        className="py-1.5 px-3 bg-[#1B1F3B] hover:bg-indigo-950 text-white font-black text-[9px] uppercase tracking-widest rounded-xl transition-all shadow-sm flex items-center gap-1 cursor-pointer hover:scale-105 active:scale-95"
                      >
                        Draw Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Premium Counseling Practice Area */}
      <div className="glass p-5 md:p-8 rounded-[2.5rem] shadow-xl border-white/80 bg-white/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
          <Sparkles className="w-48 h-48" />
        </div>

        <div className="mb-6">
           <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] bg-indigo-600 text-white font-extrabold uppercase px-3 py-1 rounded-full tracking-widest shadow-sm">Premium Module Workspace</span>
              {!isPremium && <Lock className="w-4 h-4 text-amber-600 animate-pulse" />}
           </div>
           <h3 className="serif text-2xl font-bold text-slate-900 leading-tight">Accredited Specialization & Intervention Exercises</h3>
           <p className="text-xs font-semibold text-slate-500 mt-1 max-w-xl">
             These exercises utilize deeper bilateral brain mechanisms and symbolic psychological theory to assist clients dealing with strong emotional barriers.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {premiumExercises.map(ex => {
             const done = completedActivities.includes(ex.key);
             return (
               <div key={ex.key} className={cn(
                  "p-5 rounded-2xl border relative flex flex-col justify-between min-h-[140px]",
                  isPremium 
                    ? "bg-white border-indigo-200 shadow-sm" 
                    : "bg-stone-50/50 border-stone-200/50 opacity-80"
               )}>
                  <div>
                    <div className="flex items-start justify-between">
                       <h4 className="font-extrabold text-slate-900 border-b border-indigo-50 pb-2 text-sm">{ex.title}</h4>
                       {!isPremium && <Lock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />}
                    </div>
                    <p className="text-xs text-slate-500 font-semibold mt-2 font-mono">Suggested Client Intake Time: {ex.duration}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    {isPremium ? (
                      <>
                        <span className="text-[9px] text-[#2D2D2D]/60 font-extrabold uppercase">Status: Unlocked for Canvas</span>
                        <span className={cn(
                          "px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-widest uppercase",
                          done ? "bg-emerald-50 text-emerald-700" : "bg-indigo-50 text-indigo-700"
                        )}>
                          {done ? 'DONE' : 'READY TO DRAW'}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-[9px] text-amber-700 font-extrabold uppercase tracking-widest">Locked Standard Profile</span>
                        <button 
                          onClick={onUpgrade}
                          className="bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full transition-transform active:scale-95 cursor-pointer"
                        >
                          Unlock Exercise
                        </button>
                      </>
                    )}
                  </div>
               </div>
             );
          })}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
     REFLECTIONS TAB: Dynamic text entries, journaling, and community sharing
   ========================================================================== */
function ReflectionsTab({ 
  reflections, 
  newReflectionText, 
  setNewReflectionText, 
  handleSaveReflection,
  handlePostReflectionToCommunity,
  isPremium,
  onUpgrade
}: { 
  reflections: any[], 
  newReflectionText: string, 
  setNewReflectionText: (val: string) => void, 
  handleSaveReflection: () => void,
  handlePostReflectionToCommunity: (text: string) => void,
  isPremium: boolean,
  onUpgrade: () => void
}) {

  // Premium Worksheet contents for download
  const guidedQuestionBlocks = [
    "1. Under visual inspection, did the client utilize high drawing force (thick lines) or low drawing force (faint continuous lines)?",
    "2. How did the color selection relate to the client's stated emotional scale BEFORE entering the session?",
    "3. Identify any repeated geometrical icons, circles, or defensive border frames that indicate closure.",
    "4. Highlight physical/somatic changes observed at session closing statement (e.g. slowed breathing, released hands)."
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
      
      {/* Journal entries compiler */}
      <div className="lg:col-span-7 glass p-5 md:p-8 rounded-[2.5rem] bg-white/40 shadow-xl border-white/80">
         <h3 className="serif text-2xl font-bold mb-2 text-slate-900">Clinical Reflection Notebook</h3>
         <p className="text-xs text-slate-500 font-semibold mb-6">
            Log physical observations and client-therapist creative dialog metrics.
         </p>

         <div className="space-y-4">
           <div>
             <label className="block text-[9px] font-black mb-1.5 text-indigo-700 uppercase tracking-widest">Write Reflection Note Log</label>
             <textarea 
               value={newReflectionText}
               onChange={(e) => setNewReflectionText(e.target.value)}
               placeholder="Example: Client focused heavily on continuous circular strokes during Emotion Wave..."
               className="w-full h-44 p-5 bg-white border border-slate-100 rounded-2xl outline-none focus:border-indigo-300 font-medium text-xs sm:text-sm italic shadow-inner"
             />
           </div>

           <div className="flex flex-col sm:flex-row gap-3">
             <button 
               onClick={handleSaveReflection}
               className="flex-1 py-4 bg-[#1B1F3B] hover:bg-slate-800 text-white rounded-xl font-bold uppercase tracking-widest text-xs transition-all shadow-md text-center"
             >
               Save internally to device
             </button>
             <button 
               onClick={() => {
                 if (!newReflectionText.trim()) return;
                 handlePostReflectionToCommunity(newReflectionText.trim());
                 handleSaveReflection();
               }}
               className="py-4 px-6 bg-brand-primary text-white hover:bg-indigo-500 rounded-xl font-bold uppercase tracking-widest text-xs transition-all shadow-md text-center flex items-center justify-center gap-1.5"
             >
               <Share2 className="w-3.5 h-3.5" />
               Share to Peer Forum
             </button>
           </div>
         </div>

         {/* Premium Reflection Companion Worksheets */}
         <div className="mt-8 border-t border-slate-200/50 pt-6">
           <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] bg-indigo-600 text-white font-extrabold uppercase px-2.5 py-0.5 rounded-full tracking-wider shadow-sm">Premium Guided Notebook</span>
              {!isPremium && <Lock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />}
           </div>
           
           <div className={cn(
             "p-4 rounded-2xl border",
             isPremium ? "bg-indigo-50/20 border-indigo-100" : "bg-stone-50/50 border-transparent opacity-60"
           )}>
              <span className="font-extrabold text-[11px] text-indigo-900 uppercase block mb-1">Guided Clinical Observation Checklist</span>
              <p className="text-[10px] text-slate-500 font-semibold mb-3">Copy and paste these evaluative indices directly into your reflections.</p>
              
              <div className="space-y-2">
                 {guidedQuestionBlocks.map((q, idx) => (
                    <p key={idx} className="text-xs text-slate-700 font-bold leading-relaxed">{q}</p>
                 ))}
              </div>

              {!isPremium && (
                 <button 
                   onClick={onUpgrade}
                   className="mt-4 w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-widest rounded-xl transition-all"
                 >
                   Activate Premium Trial to Unlock Guided Checklist
                 </button>
              )}
           </div>
         </div>
      </div>

      {/* Historical Logs with Community Share triggers */}
      <div className="lg:col-span-5 glass p-5 md:p-8 rounded-[2.5rem] bg-indigo-50/30 shadow-md border-slate-200/50">
        <h3 className="serif text-xl font-bold mb-6 text-indigo-950 flex items-center gap-2">
           <BookOpen className="w-5 h-5 text-indigo-600" />
           Trainee Reflection Logs ({reflections.length})
        </h3>
        
        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
          {reflections.map((item, idx) => (
             <div key={idx} className="p-4 bg-white/70 border border-white/10 rounded-2xl hover:bg-white transition-all shadow-sm relative group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-black text-indigo-600 uppercase tracking-widest">{item.date}</span>
                  <button 
                    onClick={() => handlePostReflectionToCommunity(item.summary)}
                    title="Publish anonymously to Peer Forum board"
                    className="opacity-20 group-hover:opacity-100 hover:text-indigo-600 transition-opacity p-1 cursor-pointer flex items-center gap-1 text-[9px] font-extrabold uppercase"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Share with Peers
                  </button>
                </div>
                <p className="text-xs font-semibold italic leading-relaxed text-slate-700">"{item.summary}"</p>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
     TRAINING & PREMIUM RESOURCES: Document downloads, markdown files
   ========================================================================== */
function TrainingTab({ isPremium, handleDownloadWorksheet, onUpgrade }: { isPremium: boolean, handleDownloadWorksheet: (title: string, content: string) => void, onUpgrade: () => void }) {
  
  const standardDownloads = [
    {
      title: "Art Therapy Intake Worksheet",
      desc: "Standard form used during initial client consultation and introductory drawing analysis.",
      body: "# Art Therapy Client Intake Form\n\n**Trainee Name:** _______________________\n**Date:** 2026-05-21\n**Session Type:** Standard Draw (Introductory)\n\n### Qualitative Indices to Measure:\n1. Client reaction velocity to the color canvas.\n2. Use of negative space (unshaded background percentage).\n3. Narrative articulation during closing dialogue."
    },
    {
      title: "Symbol Translation Map & Colors Guide",
      desc: "Basic matrix describing generalized counselor interpretations for primary shades.",
      body: "# Symbology & Spectrum Translation Handout\n\n- **Blue Strokes:** Associated with physical introspection, somatic calmness, or quiet sadness.\n- **Bold Oranges/Reds:** Often mapped to sensory excitement, active release, or acute stress indicators.\n- **Heavy Graphite Blurs:** Points to defensive suppression, resistance, or fear boundaries."
    }
  ];

  const premiumDownloads = [
    {
      title: "Cognitive Drawing Analysis Handbook",
      desc: "Comprehensive diagnostic framework explaining structural symmetry and continuous loops.",
      body: "# Clinical Handbook: Abstract Sensory Interpretation\n\n**Accredited Trainee Resource ONLY**\n\n### Key Evaluation Guidelines:\n- **Hemisphere Bias:** Drawings concentrated strictly in the left hemisphere represent rational blockages. Right-oriented focus outlines strong intuitive projection.\n- **Defensive Boundary Rings:** Client circles that completely shield name letters or text indicators relate directly to interpersonal fear structures."
    },
    {
      title: "Specialized Bilateral Stimulation Outline",
      desc: "Worksheet outlining clinical bilateral drawings designed for severe emotional release.",
      body: "# Bilateral Draw Stimulation - Clinical Worksheet\n\n**Authorized Specialist Material**\n\n### Clinical Steps:\n1. Prompt client to hold equal instruments in both hands.\n2. Practice continuous, mirrors-image circles starting outward.\n3. Identify the moment where motor rhythmic synchronization takes over defensive speech centers."
    }
  ];

  return (
    <div className="space-y-8 text-left">
      <div className="glass p-5 md:p-8 rounded-[2.5rem] bg-white/40 shadow-xl border-white/80">
        <h3 className="serif text-3xl mb-2 font-bold text-slate-900 tracking-tight text-left">Academic Resource & Download Hub</h3>
        <p className="text-xs sm:text-sm font-semibold opacity-70 mb-8 text-slate-500">
           Download structured counseling worksheets on-demand. Click below to generate text markdown forms directly in your browser downloads folder.
        </p>

        {/* Standard Downloads */}
        <div className="space-y-4">
           <span className="block text-[10px] font-black uppercase tracking-widest text-[#2D2D2D]/60 mb-2">Standard Clinical Guides (Unlocked)</span>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {standardDownloads.map((w, idx) => (
                 <div key={idx} className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
                    <div>
                      <h4 className="font-extrabold text-[#1B1F3B] text-base mb-2">{w.title}</h4>
                      <p className="text-xs text-slate-500 font-semibold leading-relaxed mb-4">{w.desc}</p>
                    </div>
                    <button
                      onClick={() => handleDownloadWorksheet(w.title, w.body)}
                      className="w-full py-3 bg-indigo-50 hover:bg-indigo-100 text-[#1B1F3B] font-extrabold text-[10px] uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Standard Guide File
                    </button>
                 </div>
              ))}
           </div>
        </div>

        {/* Premium Downloads */}
        <div className="pt-8 border-t border-slate-200/50 mt-8 space-y-4">
           <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] bg-indigo-600 text-white font-extrabold uppercase px-3 py-1 rounded-full tracking-widest shadow-sm">Premium Exclusives Archive</span>
              {!isPremium && <Lock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />}
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {premiumDownloads.map((w, idx) => (
                 <div key={idx} className={cn(
                   "p-5 rounded-3xl border flex flex-col justify-between transition-all",
                   isPremium 
                     ? "bg-white border-indigo-100 shadow-sm" 
                     : "bg-slate-50 border-stone-200/40 opacity-75"
                 )}>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-base mb-2 flex items-center justify-between">
                        {w.title}
                        {!isPremium && <Lock className="w-3.5 h-3.5 text-amber-600" />}
                      </h4>
                      <p className="text-xs text-[#2D2D2D]/60 font-semibold leading-relaxed mb-4">{w.desc}</p>
                    </div>

                    {isPremium ? (
                      <button
                        onClick={() => handleDownloadWorksheet(w.title, w.body)}
                        className="w-full py-3 bg-indigo-600 hover:bg-slate-900 text-white font-extrabold text-[10px] uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download Premium Resource (Pro)
                      </button>
                    ) : (
                      <button
                        onClick={onUpgrade}
                        className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-widest rounded-xl transition-all cursor-pointer text-center"
                      >
                        Unlock Counseling Analysis Guide
                      </button>
                    )}
                 </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
     TRAINEE COMMUNITY BOARD: Art sharing with peers, comment forum
   ========================================================================== */
function CommunityTab({ posts, setPosts, onStartSession, userName }: { posts: any[], setPosts: React.Dispatch<React.SetStateAction<any[]>>, onStartSession: () => void, userName: string }) {
  
  const [forumInputText, setForumInputText] = useState('');

  const handlePostForumMessage = () => {
    if (!forumInputText.trim()) return;
    const newPost = {
      id: `post-${Date.now()}`,
      author: `${userName} (Trainee)`,
      avatar: userName[0]?.toUpperCase() || 'T',
      activity: 'Peer Discussion Entry',
      text: forumInputText.trim(),
      likes: 1,
      comments: 0,
      sharedArt: undefined, // Pure discussion text post
      time: 'Just now'
    };
    setPosts(prev => [newPost, ...prev]);
    setForumInputText('');
  };

  const handleLikePost = (id: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
      
      {/* Forum/Posting Panel */}
      <div className="lg:col-span-8 space-y-6">
         <div className="glass p-5 md:p-6 rounded-[2rem] bg-white/40 shadow-sm border-white/80">
            <h3 className="serif text-xl sm:text-2xl font-bold mb-2 text-slate-900">Peer support & Discussion space</h3>
            <p className="text-[11px] text-slate-500 font-semibold mb-4">Post clinical insights, ask advice on drawing resistance, or exchange therapeutic notes.</p>
            
            <div className="space-y-3">
               <textarea 
                 value={forumInputText}
                 onChange={(e) => setForumInputText(e.target.value)}
                 placeholder="Share an observation: 'Tried the Emotion Wave with a resistive adult. The bilateral stroke release worked wonderfully...'"
                 className="w-full p-4 bg-white border border-slate-100 rounded-2xl outline-none focus:border-indigo-300 font-medium text-xs sm:text-sm italic shadow-inner h-24"
               />
               <button
                 onClick={handlePostForumMessage}
                 className="w-full py-3 bg-[#1B1F3B] hover:bg-slate-800 text-white font-extrabold text-[10px] uppercase tracking-widest rounded-xl transition-all shadow-md text-center cursor-pointer"
               >
                 Submit Insight to Global Board
               </button>
            </div>
         </div>

         {/* Share Feed */}
         <div className="space-y-6">
           <h4 className="serif text-lg font-bold text-slate-900 border-b border-white pb-2 flex items-center justify-between">
              <span>Active Community Feed ({posts.length})</span>
              <span className="text-[9px] bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-black tracking-widest">Global Board</span>
           </h4>
           
           {posts.map((post) => (
              <div key={post.id} className="glass p-5 md:p-6 rounded-[2rem] bg-white/40 shadow-sm border-white/80">
                 <div className="flex items-start gap-4 text-left">
                    <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-extrabold flex items-center justify-center text-lg uppercase shrink-0">
                       {post.avatar}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                       <div className="flex items-center gap-2 mb-1">
                          <span className="font-extrabold text-slate-900 text-sm sm:text-base">{post.author}</span>
                          <span className="text-[10.5px] text-[#2D2D2D]/40 font-bold uppercase">{post.time}</span>
                       </div>
                       
                       <span className="inline-block text-[9px] bg-slate-100 text-[#1B1F3B] font-bold uppercase px-2.5 py-0.5 rounded-full mb-3 tracking-wide">
                          Practiced: {post.activity}
                       </span>

                       <p className="text-xs sm:text-sm text-slate-700 font-semibold italic leading-relaxed mb-4 leading-normal">
                          "{post.text}"
                       </p>

                       {/* Optional Post Image block (Peer artwork) */}
                       {post.sharedArt && (
                          <div className="rounded-2xl max-h-[260px] overflow-hidden border border-slate-100 my-4 shadow-sm relative group bg-indigo-950/20">
                             <img src={post.sharedArt} alt="Trainee sketch" className="w-full h-full object-cover max-h-[260px] transition-transform duration-700 group-hover:scale-105" />
                             <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-xl text-white text-[9px] font-black uppercase tracking-widest">
                                Client Session Artwork
                             </div>
                          </div>
                       )}

                       <div className="flex items-center gap-4 mt-2">
                          <button 
                            onClick={() => handleLikePost(post.id)}
                            className="bg-white/50 border border-slate-200 hover:bg-indigo-50 px-4 py-1.5 rounded-xl flex items-center gap-1.5 text-[10px] font-black text-slate-600 uppercase transition-all hover:scale-105 cursor-pointer"
                          >
                             ★ Like ({post.likes})
                          </button>
                          <span className="text-[10px] text-slate-400 font-black uppercase">
                             Comments ({post.comments})
                          </span>
                       </div>
                    </div>
                 </div>
              </div>
           ))}
         </div>
      </div>

      {/* Community rules & guidance sticky sidebar */}
      <div className="lg:col-span-4 space-y-6">
         <div className="glass p-5 rounded-[2rem] bg-indigo-50/20 border-indigo-200/40 shadow-sm">
            <span className="text-[9px] bg-indigo-600 text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-widest">Secure Peer Protocol</span>
            <span className="serif text-lg font-bold text-indigo-950 block mt-3 mb-1">Clinical Ethics Space</span>
            <p className="text-xs text-slate-600 font-semibold leading-relaxed">
               All shared drawing structures must fully respect patient privacy guidelines. Do not upload personal client photo identifiers. Anonymize names in observation notebooks.
            </p>
         </div>

         <div className="glass p-5 rounded-[2rem] bg-white/40 border-white/60 shadow-inner text-center">
            <span className="text-4xl block mb-2">🎨</span>
            <h4 className="font-extrabold text-[#1B1F3B] text-sm mb-1 uppercase">Share Your Own Drawing</h4>
            <p className="text-xs text-slate-500 font-medium mb-4">Post your latest session to receive collaborative reflections from peer co-trainees.</p>
            <button 
              onClick={onStartSession}
              className="w-full py-2 bg-brand-primary text-white font-bold text-[10px] uppercase tracking-widest rounded-xl hover:bg-indigo-500 active:scale-95 transition-transform cursor-pointer"
            >
              Start New Activity
            </button>
         </div>
      </div>
    </div>
  );
}

/* ==========================================================================
     DIGITAL CERTIFICATE ROOM: Dynamic certificate rendering and badge lists
   ========================================================================== */
function CertificatesTab({ completedActivities, reflections, userName }: { completedActivities: string[], reflections: any[], userName: string }) {
  
  const standardExercises = ['Name Sketch', 'Emotion Wave', 'Personal Message', 'Rebuild'];
  const completions = completedActivities.filter(c => standardExercises.includes(c)).length;
  const isAwardUnlocked = completions >= 3 && reflections.length >= 1;

  // Print function
  const handlePrintCertificate = () => {
    window.print();
  };

  return (
    <div className="space-y-8 text-left">
      
      {/* Top Eligibility Notice */}
      <div className="p-6 bg-white rounded-[2.5rem] border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
         <div className="text-left">
            <span className="text-[10px] bg-brand-primary text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-2">Accredited student achievement</span>
            <h3 className="serif text-2xl font-bold text-slate-900">Professional Counselor Trainee Credential Room</h3>
            <p className="text-xs text-[#2D2D2D]/60 font-semibold mt-1 max-w-xl">
               Complete standard activities to triggers art therapy hour endorsements and print your verifiable certificate.
            </p>
         </div>
         <div className="bg-indigo-50/50 border border-indigo-100 p-4 rounded-2xl flex items-center gap-3 shrink-0">
            <div className="w-12 h-12 rounded-full border-4 border-indigo-200 flex items-center justify-center text-indigo-700 font-black text-xs font-mono">
               {completions}/3
            </div>
            <div>
               <span className="block text-[10px] font-black uppercase text-indigo-900 tracking-wider">Completed Activities</span>
               <span className="text-xs text-slate-500 font-semibold">{isAwardUnlocked ? 'ELIGIBLE' : 'INCOMPLETE'}</span>
            </div>
         </div>
      </div>

      {isAwardUnlocked ? (
        <div className="space-y-6">
           {/* Interactive Print Section */}
           <div className="flex justify-end gap-3 px-4">
              <button 
                onClick={handlePrintCertificate}
                className="px-6 py-2.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-colors flex items-center gap-2 cursor-pointer shadow-md"
              >
                <Printer className="w-4 h-4" />
                Print Certificate PDF
              </button>
           </div>

           {/* The Certificate design container */}
           <div id="printable-certificate" className="printable-certificate max-w-4xl mx-auto rounded-3xl border-[16px] border-[#1B1F3B] bg-amber-50/20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-stone-50 to-amber-50/10 p-8 sm:p-14 md:p-16 relative shadow-2xl text-center flex flex-col justify-between min-h-[580px] border-double m-2 select-none">
              
              {/* Golden internal margin borders */}
              <div className="absolute inset-2 border-2 border-amber-600/30 rounded-2xl pointer-events-none" />
              <div className="absolute inset-4 border border-amber-600/20 rounded-xl pointer-events-none" />

              {/* Watermark Logo Backing */}
              <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                 <Award className="w-[320px] h-[320px] text-indigo-700 font-black" />
              </div>

              {/* Top Certificate Header info */}
              <div className="relative z-10 space-y-4">
                 <div className="w-16 h-16 bg-[#1B1F3B] text-white rounded-full flex items-center justify-center font-bold text-2xl shadow-xl mx-auto border-2 border-amber-500">AH</div>
                 <span className="block text-amber-800 font-extrabold text-[10px] uppercase tracking-[0.4em] text-center">ART-HEAL CLINICAL EDUCATION BOARD</span>
                 <h2 className="serif text-3xl sm:text-4xl md:text-5xl font-black text-rose-950 tracking-tight leading-none mt-2">Certificate of Completion</h2>
                 <div className="w-32 h-[1.5px] bg-amber-800/40 mx-auto mt-4" />
              </div>

              {/* Recipient Text Block */}
              <div className="relative z-10 my-8 space-y-3">
                 <span className="serif text-stone-500 text-sm italic font-medium">This professional program credential is proudly awarded to</span>
                 <h3 className="serif text-3xl sm:text-4xl font-extrabold text-[#1B1F3B] border-b-2 border-[#1B1F3B]/10 max-w-md mx-auto py-2 uppercase tracking-wide italic-serif">
                   {userName || "Accredited Trainee"}
                 </h3>
                 <p className="text-xs sm:text-sm text-stone-600 font-semibold max-w-xl mx-auto leading-relaxed mt-4">
                   for successfully fulfilling all practice hours, drawing diagnostics, and interactive therapeutic interventions, certifying standard competence as an 
                   <strong className="block text-indigo-900 uppercase font-black tracking-widest text-[11px] mt-2 bg-indigo-50 px-4 py-1.5 rounded-full inline-block">Expressive Counseling Scholar and Practitioner</strong>
                 </p>
              </div>

              {/* Footer Stamp & Signature lines */}
              <div className="relative z-10 grid grid-cols-3 gap-6 items-end pt-8 border-t border-stone-200">
                 {/* Director Line Left */}
                 <div className="flex flex-col items-center">
                    <span className="serif text-xs font-semibold italic text-stone-700 font-serif">K. Montgomery, Ph.D.</span>
                    <div className="w-24 h-[1px] bg-stone-400 my-1" />
                    <span className="text-[7.5px] font-bold uppercase text-stone-400">Clinical Supervisor</span>
                 </div>

                 {/* Official Stamp Center */}
                 <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full border-4 border-amber-600/40 border-dotted p-0.5 flex items-center justify-center relative">
                       <div className="w-full h-full rounded-full bg-amber-50 flex flex-col items-center justify-center border-2 border-amber-700/60 shadow-inner">
                         <span className="text-[7px] font-black text-amber-800 leading-none">VERIFIED</span>
                         <span className="text-[8px] font-black text-amber-900 uppercase tracking-widest leading-none mt-0.5">AH-2026</span>
                         <span className="text-[6px] text-stone-400 mt-1">SEAL</span>
                       </div>
                    </div>
                 </div>

                 {/* Date Line Right */}
                 <div className="flex flex-col items-center">
                    <span className="text-[10px] font-mono font-extrabold text-stone-700">May 21, 2026</span>
                    <div className="w-24 h-[1px] bg-stone-400 my-1" />
                    <span className="text-[7.5px] font-bold uppercase text-stone-400">Date of Validation</span>
                 </div>
              </div>

           </div>
        </div>
      ) : (
        <div className="glass p-10 rounded-[3rem] border-white/80 bg-white/40 shadow-inner text-center max-w-2xl mx-auto">
           <Lock className="w-16 h-16 text-amber-600 mx-auto mb-6 opacity-80" />
           <h3 className="serif text-2xl font-bold text-rose-950 mb-3">Academic Certificate Locked</h3>
           <p className="text-xs sm:text-sm text-slate-500 font-semibold mb-6 leading-relaxed">
              Complete at least 3 standard drawing activities and write 1 reflection notes index to generate your digital verifiable certificate. Maintain diligent coursework records to unlock.
           </p>

           <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto text-left mb-6">
              <div className="p-4 bg-white rounded-2xl border border-slate-100 font-bold text-xs flex justify-between items-center text-slate-700">
                 <span>Activities ({completions}/3)</span>
                 <span>{completions >= 3 ? '✓' : 'Pending'}</span>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-100 font-bold text-xs flex justify-between items-center text-slate-700">
                 <span>Reflection ({reflections.length}/1)</span>
                 <span>{reflections.length >= 1 ? '✓' : 'Pending'}</span>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
     SETTINGS SECTION: Upgrading capabilities, database options
   ========================================================================== */
function SettingsSection({ 
  userName, 
  darkMode, 
  onToggleDarkMode, 
  onUpdateProfile,
  onLogout,
  isPremium,
  setIsPremium,
  completedActivities,
  reflections
}: { 
  userName: string, 
  darkMode?: boolean, 
  onToggleDarkMode?: () => void,
  onUpdateProfile?: (name: string) => void,
  onLogout: () => void,
  isPremium: boolean,
  setIsPremium?: (val: boolean) => void,
  completedActivities: string[],
  reflections: any[]
}) {
  const [tempName, setTempName] = React.useState(userName);

  return (
    <div className="max-w-4xl space-y-8 text-left">
      {/* Profile Header card */}
      <div className="glass p-5 md:p-8 rounded-[1.5rem] md:rounded-[3rem] flex flex-col md:flex-row items-center gap-6 md:gap-8 shadow-2xl bg-white/40 border-white/80">
        <div className="relative group shrink-0">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white border-4 border-white shadow-xl flex items-center justify-center text-3xl sm:text-4xl font-bold text-brand-primary backdrop-blur-md">
            {userName[0]}
          </div>
          <button className="absolute bottom-0 right-0 p-2 sm:p-3 bg-brand-primary text-white rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer">
            <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <div className="mb-4">
            <span className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-indigo-700 block mb-1"> counseling student portfolio</span>
            <input 
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              className="serif text-3xl font-light bg-transparent border-b border-indigo-200/50 focus:border-brand-primary outline-none transition-colors w-full md:w-auto text-slate-900"
            />
          </div>
          <button 
            onClick={() => onUpdateProfile?.(tempName)}
            className="text-[10px] font-bold uppercase tracking-widest text-[#1B1F3B] bg-white border border-slate-200 px-6 py-2 rounded-full hover:bg-[#1B1F3B] hover:text-white transition-all shadow-sm cursor-pointer"
          >
            Update Profile Information
          </button>
        </div>
      </div>

      {/* Subscription licensing status */}
      <div className="glass p-5 md:p-8 rounded-[2rem] shadow-xl bg-white/40 border-[#1B1F3B]/10">
         <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-50 rounded-xl text-indigo-700">
               <Sparkles className="w-5 h-5" />
            </div>
            <div>
               <h4 className="font-extrabold text-slate-900 uppercase tracking-wider text-xs">Licensing Subscription Plan</h4>
               <p className="text-[11px] text-slate-500 font-semibold">Verify professional credential credentials and billing active status.</p>
            </div>
         </div>

         <div className="p-6 rounded-2xl bg-white border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="text-left space-y-1">
               <span className="text-[10px] bg-slate-100 text-slate-500 font-extrabold px-2.5 py-0.5 rounded-full inline-block">SYSTEM PLAN LICENSE</span>
               <h5 className="serif text-xl font-bold text-slate-900 italic-serif">
                  {isPremium ? "Premium Clinical Training Suite" : "Art-Heal Academic Standard Plan"}
               </h5>
               <p className="text-xs font-semibold text-[#2D2D2D]/60 max-w-sm mt-1 leading-normal">
                  {isPremium 
                    ? "Full clinical unlocks: Bilateral drawing triggers, custom counselor handbook mapping and peer shared reflection panels." 
                    : "Standard student features only. Locks apply on dream symbolic mapping outlines."}
               </p>
            </div>
            
            <div className="shrink-0 flex items-center gap-2">
               {isPremium ? (
                  <>
                    <span className="text-xs text-indigo-700 bg-indigo-50 border border-indigo-100 px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1 shadow-sm">
                      ★ Active Trial Suite
                    </span>
                    <button 
                      onClick={() => setIsPremium?.(false)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                    >
                      Downgrade Tier
                    </button>
                  </>
               ) : (
                  <button 
                    onClick={() => setIsPremium?.(true)}
                    className="px-5 py-3 bg-amber-500 hover:bg-amber-400 text-[#1a1a1a] rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4" />
                    Trial Premium Account
                  </button>
               )}
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Appearance settings */}
        <SettingsCard title="Appearance" icon={<Palette className="text-brand-primary" />}>
          <div className="flex items-center justify-between p-4 bg-white/40 rounded-2xl">
            <div className="flex items-center gap-3 font-medium opacity-70">
              {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">{darkMode ? "Dark Mode" : "Light Mode"}</span>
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

         {/* Account details */}
         <SettingsCard title="Account Admin" icon={<UserCircle className="text-purple-500" />}>
           <div className="space-y-2">
              <SettingsAction label="Manage Student Credentials" />
              <SettingsAction label="Export My Counseling Hours" />
              <button 
                onClick={onLogout}
                className="w-full text-left p-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors font-bold text-xs uppercase tracking-widest border border-transparent hover:border-red-100"
              >
                Logout from Portal
              </button>
           </div>
         </SettingsCard>
      </div>
    </div>
  );
}

function SettingsCard({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) {
  return (
    <div className="glass p-5 sm:p-6 rounded-[2rem] shadow-xl border-white/60 bg-white/40 text-left">
      <div className="flex items-center gap-3 mb-6">
         <div className="p-2.5 bg-white rounded-xl shadow-sm backdrop-blur-md border border-slate-100">{icon}</div>
         <h4 className="font-extrabold text-slate-800 uppercase tracking-wider text-xs">{title}</h4>
      </div>
      {children}
    </div>
  );
}

function ToggleOption({ label, defaultChecked = false }: { label: string, defaultChecked?: boolean }) {
  const [checked, setChecked] = React.useState(defaultChecked);
  return (
    <div className="flex items-center justify-between p-3 bg-white/50 rounded-xl border border-slate-100">
      <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{label}</span>
      <button 
        onClick={() => setChecked(!checked)}
        className={cn(
          "w-10 h-5 rounded-full relative transition-colors",
          checked ? "bg-indigo-600" : "bg-stone-200"
        )}
      >
        <div className={cn(
          "absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform",
          checked ? "translate-x-5" : "translate-x-1"
        )} />
      </button>
    </div>
  );
}

function SettingsAction({ label }: { label: string }) {
  return (
    <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/40 transition-all group">
      <span className="text-xs font-extrabold text-slate-700 uppercase group-hover:text-indigo-700">{label}</span>
      <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
    </button>
  );
}

function MobileNavLink({ icon, active = false, onClick, label }: { icon: React.ReactNode, active?: boolean, onClick?: () => void, label: string }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-0.5"
    >
      <div className={cn(
        "p-1.5 rounded-xl transition-all",
        active ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-110" : "text-[#1B1F3B]/55"
      )}>
        {icon}
      </div>
      <span className={cn(
        "text-[8px] font-black uppercase tracking-wider scale-90",
        active ? "text-indigo-600 mt-0.5" : "text-[#1B1F3B]/40"
      )}>{label}</span>
    </button>
  );
}

function SidebarLink({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 p-3 rounded-[1.25rem] transition-all font-bold text-xs uppercase tracking-wider",
        active 
          ? "bg-[#1B1F3B] text-white shadow-lg shadow-brand-primary/20 scale-[1.01]" 
          : "hover:bg-white/60 text-slate-700 hover:text-indigo-600 border border-transparent hover:border-slate-200/50"
      )}
    >
      <span className={cn("w-4 h-4", active ? "text-white" : "text-indigo-600/60")}>{icon}</span>
      <span>{label}</span>
    </button>
  );
}
