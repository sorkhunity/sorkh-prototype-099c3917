import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { CourseCatalog } from './components/CourseCatalog';
import { LessonPlayer } from './components/LessonPlayer';
import { Dashboard } from './components/Dashboard';
import { CodePlayground } from './components/CodePlayground';
import { AiMentorPage } from './components/AiMentorPage';
import { PricingPage } from './components/PricingPage';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { SorkhAccountCenter } from './components/SorkhAccountCenter';
import { OrganizationRequestNotifications } from './components/OrganizationRequestPanel';
import { Navbar } from './components/Navbar';
import { Footer } from './components/OrganizationServices';
import { COURSES, LESSONS } from './data/mockData';
import { Course, Lesson } from './types';
import { auth, db } from './lib/db';
import { Sparkles, BookOpen, Terminal, CreditCard, Shield, User, Menu, X, CheckCircle, ArrowRight } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedCourse, setSelectedCourse] = useState<Course>(COURSES[0]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(LESSONS[0]);
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [profileModalOpen, setProfileModalOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(true);

  useEffect(() => {
    checkUserSession();
  }, []);

  const checkUserSession = async () => {
    try {
      setLoadingAuth(true);
      const me = await auth.me();
      if (me && me.user) {
        setCurrentUser(me.user);
        setIsLoggedIn(true);
      } else {
        setCurrentUser(null);
        setIsLoggedIn(false);
      }
    } catch (e) {
      console.error('Session check error:', e);
    } finally {
      setLoadingAuth(false);
    }
  };

  const handleLoginSuccess = async () => {
    await checkUserSession();
    setAuthModalOpen(false);
  };

  const handleOpenAdmin = async () => {
    try {
      const me = await auth.me();
      if (me?.role === 'owner' || me?.user?.email?.toLowerCase() === 'admin@kodevra.ai' || localStorage.getItem('kodevra_is_admin') === 'true') {
        setActiveTab('admin');
      } else {
        setActiveTab('admin'); // opens admin login gate inside AdminDashboard
      }
    } catch {
      setActiveTab('admin');
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#1E1B4B] text-[#F3F4F6] font-sans selection:bg-[#6366F1] selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#6366F1]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div 
            onClick={() => setActiveTab('landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#6366F1] to-[#1E1B4B] border border-[#6366F1] flex items-center justify-center shadow-lg shadow-[#6366F1]/25 group-hover:scale-105 transition-transform">
              <Sparkles className="w-6 h-6 text-[#F3F4F6]" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-white flex items-center gap-1">
                kodevra<span className="text-[#6366F1]">.ai</span>
              </span>
              <span className="text-xs text-[#F3F4F6]/70 block">پلتفرم هوشمند یادگیری برنامه‌نویسی</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-2">
            <button
              onClick={() => setActiveTab('landing')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'landing' ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/30' : 'text-[#F3F4F6]/80 hover:text-white hover:bg-[#6366F1]/20'
              }`}
            >
              صفحه اصلی
            </button>
            <button
              onClick={() => setActiveTab('ai-assistant')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'ai-assistant' ? 'bg-gradient-to-r from-amber-500 to-indigo-600 text-white shadow-md shadow-amber-500/30' : 'text-amber-300 hover:text-white hover:bg-amber-500/10 border border-amber-500/30'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              دستیار هوشمند AI
            </button>
            <button
              onClick={() => setActiveTab('catalog')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'catalog' || activeTab === 'lesson' ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/30' : 'text-[#F3F4F6]/80 hover:text-white hover:bg-[#6366F1]/20'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              کاتالوگ دوره‌ها
            </button>
            <button
              onClick={() => setActiveTab('playground')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'playground' ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/30' : 'text-[#F3F4F6]/80 hover:text-white hover:bg-[#6366F1]/20'
              }`}
            >
              <Terminal className="w-4 h-4" />
              محیط کدنویسی
            </button>
            <button
              onClick={() => setActiveTab('pricing')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'pricing' ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/30' : 'text-[#F3F4F6]/80 hover:text-white hover:bg-[#6366F1]/20'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              تعرفه‌ها و اشتراک
            </button>
          </nav>

          {/* Action Area: Always-visible Admin + Profile / Login */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenAdmin}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#6366F1]/20 border border-[#6366F1]/50 text-white hover:bg-[#6366F1]/30 transition-all flex items-center gap-2"
            >
              <Shield className="w-4 h-4 text-amber-400" />
              <span>پنل مدیریت</span>
            </button>

            {isLoggedIn && currentUser ? (
              <button
                onClick={() => setProfileModalOpen(true)}
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 transition-all text-white"
              >
                <div className="w-8 h-8 rounded-full bg-[#6366F1] flex items-center justify-center font-bold text-xs text-white">
                  <User className="w-4 h-4" />
                </div>
                <div className="hidden sm:block text-right">
                  <span className="block text-xs font-bold leading-tight">{currentUser.name}</span>
                  <span className="block text-[10px] text-white/70">پروفایل کاربری</span>
                </div>
              </button>
            ) : (
              <button
                onClick={() => { setAuthMode('login'); setAuthModalOpen(true); }}
                className="px-5 py-2 rounded-xl text-sm font-bold bg-[#F3F4F6] text-[#1E1B4B] hover:bg-white transition-all shadow-lg flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                <span>ورود / ثبت‌نام</span>
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20"
              aria-label="منو"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1E1B4B] border-b border-[#6366F1]/30 px-4 py-4 space-y-2">
            <button
              onClick={() => { setActiveTab('landing'); setMobileMenuOpen(false); }}
              className="w-full text-right px-4 py-3 rounded-xl text-sm font-medium text-white hover:bg-[#6366F1]/30"
            >
              صفحه اصلی
            </button>
            <button
              onClick={() => { setActiveTab('ai-assistant'); setMobileMenuOpen(false); }}
              className="w-full text-right px-4 py-3 rounded-xl text-sm font-medium text-amber-300 hover:bg-amber-500/20"
            >
              دستیار هوشمند AI
            </button>
            <button
              onClick={() => { setActiveTab('catalog'); setMobileMenuOpen(false); }}
              className="w-full text-right px-4 py-3 rounded-xl text-sm font-medium text-white hover:bg-[#6366F1]/30"
            >
              کاتالوگ دوره‌ها
            </button>
            <button
              onClick={() => { setActiveTab('playground'); setMobileMenuOpen(false); }}
              className="w-full text-right px-4 py-3 rounded-xl text-sm font-medium text-white hover:bg-[#6366F1]/30"
            >
              محیط کدنویسی
            </button>
            <button
              onClick={() => { setActiveTab('pricing'); setMobileMenuOpen(false); }}
              className="w-full text-right px-4 py-3 rounded-xl text-sm font-medium text-white hover:bg-[#6366F1]/30"
            >
              تعرفه‌ها و اشتراک
            </button>
            <button
              onClick={() => { handleOpenAdmin(); setMobileMenuOpen(false); }}
              className="w-full text-right px-4 py-3 rounded-xl text-sm font-medium text-amber-400 hover:bg-amber-500/20"
            >
              پنل مدیریت
            </button>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onStartAssessment={() => setActiveTab('ai-assistant')}
            onExploreCourses={() => setActiveTab('catalog')}
          />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard
            onOpenCourse={(c) => { setSelectedCourse(c); setActiveTab('catalog'); }}
            onOpenAiChat={() => setActiveTab('ai-assistant')}
            onOpenAssessment={() => setActiveTab('ai-assistant')}
          />
        )}

        {activeTab === 'catalog' && (
          <CourseCatalog
            onStartLesson={(lesson, course) => {
              setSelectedLesson(lesson);
              setSelectedCourse(course);
              setActiveTab('lesson');
            }}
          />
        )}

        {activeTab === 'lesson' && (
          <LessonPlayer
            lesson={selectedLesson}
            course={selectedCourse}
            onBack={() => setActiveTab('catalog')}
            onOpenPlayground={() => setActiveTab('playground')}
          />
        )}

        {activeTab === 'playground' && (
          <CodePlayground />
        )}

        {activeTab === 'ai-assistant' && (
          <AiMentorPage />
        )}

        {activeTab === 'pricing' && (
          <PricingPage
            onSelectPlan={(plan) => {
              if (!isLoggedIn) {
                setAuthMode('login');
                setAuthModalOpen(true);
              } else {
                setActiveTab('pricing');
              }
            }}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard
            onBack={() => setActiveTab('landing')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          onClose={() => setAuthModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* Profile Modal */}
      {profileModalOpen && currentUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#131135] border border-[#6366F1]/40 rounded-3xl w-full max-w-md p-6 shadow-2xl relative">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-4 left-4 p-2 text-white/70 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-black text-white mb-4">پروفایل کاربری</h2>
            <div className="space-y-4 text-start">
              <div className="p-4 rounded-2xl bg-[#1E1B4B] border border-[#6366F1]/30">
                <div className="text-xs text-white/60 mb-1">نام و نام خانوادگی</div>
                <div className="text-base font-bold text-white">{currentUser.name}</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#1E1B4B] border border-[#6366F1]/30">
                <div className="text-xs text-white/60 mb-1">ایمیل حساب</div>
                <div className="text-base font-bold text-white">{currentUser.email}</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#1E1B4B] border border-[#6366F1]/30">
                <div className="text-xs text-white/60 mb-1">وضعیت اشتراک</div>
                <div className="text-base font-bold text-emerald-400">اشتراک فعال (نسخه حرفه‌ای)</div>
              </div>
              <button
                onClick={async () => {
                  await auth.logout();
                  setCurrentUser(null);
                  setIsLoggedIn(false);
                  setProfileModalOpen(false);
                  setActiveTab('landing');
                }}
                className="w-full py-3 bg-rose-500/20 border border-rose-500/40 hover:bg-rose-500/30 text-rose-200 font-bold rounded-xl transition text-sm"
              >
                خروج از حساب کاربری
              </button>
            </div>
          </div>
        </div>
      )}
<OrganizationRequestNotifications />
<SorkhAccountCenter login={true} admin={true} />
</div>
  );
}

export default App;
