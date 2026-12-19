import SorkhAccountCenter from "./components/SorkhAccountCenter";
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { CourseCatalog } from './components/CourseCatalog';
import { LessonPlayer } from './components/LessonPlayer';
import { Dashboard } from './components/Dashboard';
import { PricingPage } from './components/PricingPage';
import { AdminDashboard } from './components/AdminDashboard';
import { AiMentorPage } from './components/AiMentorPage';
import { CodePlayground } from './components/CodePlayground';
import { AuthModal } from './components/AuthModal';
import { DEFAULT_USER, UserProfile, Course, Lesson } from './types';
import { COURSES } from './data/mockData';
import { db, auth } from './lib/db';
import { Sparkles, Shield, User, LogOut, CheckCircle2, AlertCircle, X, Terminal, BookOpen, GraduationCap, CreditCard, LayoutDashboard } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEFAULT_USER);
  const [userRole, setUserRole] = useState<string>('member');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedCourse, setSelectedCourse] = useState<Course>(() => COURSES?.[0] || {} as Course);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(() => COURSES?.[0]?.lessons?.[0] || {} as Lesson);
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'owner' | 'needsProfile'>('login');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [purchases, setPurchases] = useState<any[]>([]);

  // Sync auth on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const me = await auth.me();
      if (me && me.user) {
        setIsLoggedIn(true);
        setUserRole(me.role);
        setCurrentUser({
          ...DEFAULT_USER,
          ...(me.user as any),
          id: me.actorId || me.user.id || DEFAULT_USER.id,
          name: me.user.name || DEFAULT_USER.name,
          email: me.user.email || DEFAULT_USER.email,
          needsProfile: me.user.needsProfile || false,
          plan: me.user.plan
        });
        if (me.user.needsProfile) {
          setAuthMode('needsProfile');
          setAuthModalOpen(true);
        }
      } else {
        setIsLoggedIn(false);
        setUserRole('member');
      }
    } catch (err) {
      console.error('Auth check error:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
      setIsLoggedIn(false);
      setUserRole('member');
      setCurrentUser(DEFAULT_USER);
      setActiveTab('landing');
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenAdmin = async () => {
    try {
      const me = await auth.me();
      if (me && me.role === 'owner') {
        setActiveTab('admin');
      } else {
        setAuthMode('owner');
        setAuthModalOpen(true);
      }
    } catch {
      setAuthMode('owner');
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] font-sans antialiased selection:bg-[#6366F1] selection:text-white flex flex-col justify-between">
      {/* Top Professional Header */}
      <header className="sticky top-0 z-40 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#6366F1]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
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
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onStartLearning={() => setActiveTab('catalog')}
            onOpenAi={() => setActiveTab('ai-assistant')}
            onOpenPricing={() => setActiveTab('pricing')}
            onOpenAssessment={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'catalog' && (
          <CourseCatalog
            onSelectCourse={(course) => {
              setSelectedCourse(course);
              if (course.lessons && course.lessons.length > 0) {
                setSelectedLesson(course.lessons[0]);
              }
              setActiveTab('lesson');
            }}
          />
        )}
        {activeTab === 'lesson' && (
          <LessonPlayer
            course={selectedCourse}
            lesson={selectedLesson}
            onBack={() => setActiveTab('catalog')}
            onSelectLesson={(lesson) => setSelectedLesson(lesson)}
          />
        )}
        {activeTab === 'dashboard' && (
          <Dashboard user={currentUser} />
        )}
        {activeTab === 'pricing' && (
          <PricingPage
            user={currentUser}
            onPurchaseSuccess={() => {
              checkAuthStatus();
            }}
          />
        )}
        {activeTab === 'ai-assistant' && (
          <AiMentorPage user={currentUser} />
        )}
        {activeTab === 'playground' && (
          <CodePlayground
            user={currentUser}
            onBack={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'admin' && (
          userRole === 'owner' ? (
            <AdminDashboard />
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
                <Shield className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">دسترسی محدود به مدیر کل</h2>
              <p className="text-sm text-[#F3F4F6]/70">
                برای ورود به پنل مدیریت کل سیستم، لطفاً با حساب کاربری مدیریت (Owner) وارد شوید.
              </p>
              <button
                onClick={() => { setAuthMode('owner'); setAuthModalOpen(true); }}
                className="px-6 py-3 rounded-xl bg-[#6366F1] text-white font-bold text-sm shadow-lg hover:bg-[#6366F1]/90 transition-all"
              >
                ورود به عنوان مدیر
              </button>
            </div>
          )
        )}
      </main>

      {/* Complete Footer */}
      <footer className="bg-[#0F0D24] border-t border-[#6366F1]/30 pt-16 pb-12 mt-20 text-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">kodevra<span className="text-[#6366F1]">.ai</span></span>
            </div>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              پلتفرم پیشرفته یادگیری برنامه‌نویسی با پشتیبانی هوش مصنوعی، تمرین‌های زنده آنلاین و مسیرهای شغلی استاندارد صنعت فناوری.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('catalog')} className="hover:text-white transition-colors">
                  کاتالوگ دوره‌های تخصصی
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-assistant')} className="hover:text-white transition-colors">
                  دستیار هوشمند AI
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('pricing')} className="hover:text-white transition-colors">
                  تعرفه‌ها و پلن‌های اشتراک
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">امکانات پلتفرم</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('playground')} className="hover:text-white transition-colors">
                  محیط کدنویسی و تمرین آنلاین
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-white transition-colors">
                  داشبورد ارزیابی و پیشرفت
                </button>
              </li>
              <li>
                <button onClick={handleOpenAdmin} className="hover:text-white transition-colors">
                  پنل مدیریت سیستم
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">پشتیبانی و ارتباط</h4>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              تیم پشتیبانی ما ۲۴ ساعته آماده پاسخگویی به سوالات و راهنمایی شما در مسیر کدنویسی است.
            </p>
            <button
              onClick={() => alert('تیکت پشتیبانی شما ثبت شد. کارشناسان ما به زودی با شما تماس می‌گیرند.')}
              className="px-4 py-2 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 hover:bg-[#6366F1]/30 text-white text-xs font-bold transition-all"
            >
              ارسال درخواست پشتیبانی
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F3F4F6]/60">
          <p>© تمامی حقوق برای پلتفرم هوشمند کدورا (kodevra.ai) محفوظ است.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <span>حریم خصوصی کاربران</span>
            <span>قوانین استفاده از سرویس</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          initialMode={authMode}
          onClose={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
          onSuccess={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
        />
      )}

      {/* Profile Modal */}
      {profileModalOpen && currentUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1E1B4B] border border-[#6366F1]/50 rounded-2xl w-full max-w-md p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-4 left-4 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="w-14 h-14 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white font-bold text-xl shadow-lg">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{currentUser.name}</h3>
                <p className="text-xs text-white/70">{currentUser.email}</p>
                <span className="inline-block mt-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium">
                  حساب کاربری فعال
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-white/80">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">هدف یادگیری:</span>
                <span className="font-medium text-white">{currentUser.learningGoal || currentUser.goal || 'توسعه نرم‌افزار پیشرفته'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">زبان ترجیحی:</span>
                <span className="font-medium text-white">{currentUser.preferredLanguage || 'C# / Python'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">وضعیت اشتراک:</span>
                <span className="font-medium text-amber-400">
                  {currentUser.plan ? `${currentUser.plan.name} (${currentUser.plan.status === 'approved' ? 'تأیید شده' : 'در انتظار بررسی'})` : 'پلن رایگان'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  setActiveTab('dashboard');
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#6366F1] hover:bg-[#6366F1]/90 text-white font-bold text-xs shadow-lg transition-all"
              >
                مشاهده داشبورد کامل
              </button>
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  handleLogout();
                }}
                className="py-2.5 px-4 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold text-xs transition-all flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            </div>
          </div>
        </div>
      )}
    <SorkhAccountCenter login={true} admin={true} />
</div>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEFAULT_USER);
  const [userRole, setUserRole] = useState<string>('member');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedCourse, setSelectedCourse] = useState<Course>(() => COURSES?.[0] || {} as Course);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(() => COURSES?.[0]?.lessons?.[0] || {} as Lesson);
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'owner' | 'needsProfile'>('login');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [purchases, setPurchases] = useState<any[]>([]);

  // Sync auth on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const me = await auth.me();
      if (me && me.user) {
        setIsLoggedIn(true);
        setUserRole(me.role);
        setCurrentUser({
          ...DEFAULT_USER,
          ...(me.user as any),
          id: me.actorId || me.user.id || DEFAULT_USER.id,
          name: me.user.name || DEFAULT_USER.name,
          email: me.user.email || DEFAULT_USER.email,
          needsProfile: me.user.needsProfile || false,
          plan: me.user.plan
        });
        if (me.user.needsProfile) {
          setAuthMode('needsProfile');
          setAuthModalOpen(true);
        }
      } else {
        setIsLoggedIn(false);
        setUserRole('member');
      }
    } catch (err) {
      console.error('Auth check error:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
      setIsLoggedIn(false);
      setUserRole('member');
      setCurrentUser(DEFAULT_USER);
      setActiveTab('landing');
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenAdmin = async () => {
    try {
      const me = await auth.me();
      if (me && me.role === 'owner') {
        setActiveTab('admin');
      } else {
        setAuthMode('owner');
        setAuthModalOpen(true);
      }
    } catch {
      setAuthMode('owner');
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] font-sans antialiased selection:bg-[#6366F1] selection:text-white flex flex-col justify-between">
      {/* Top Professional Header */}
      <header className="sticky top-0 z-40 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#6366F1]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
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
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onStartLearning={() => setActiveTab('catalog')}
            onOpenAi={() => setActiveTab('ai-assistant')}
            onOpenPricing={() => setActiveTab('pricing')}
            onOpenAssessment={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'catalog' && (
          <CourseCatalog
            onSelectCourse={(course) => {
              setSelectedCourse(course);
              if (course.lessons && course.lessons.length > 0) {
                setSelectedLesson(course.lessons[0]);
              }
              setActiveTab('lesson');
            }}
          />
        )}
        {activeTab === 'lesson' && (
          <LessonPlayer
            course={selectedCourse}
            lesson={selectedLesson}
            onBack={() => setActiveTab('catalog')}
            onSelectLesson={(lesson) => setSelectedLesson(lesson)}
          />
        )}
        {activeTab === 'dashboard' && (
          <Dashboard user={currentUser} />
        )}
        {activeTab === 'pricing' && (
          <PricingPage
            user={currentUser}
            onPurchaseSuccess={() => {
              checkAuthStatus();
            }}
          />
        )}
        {activeTab === 'ai-assistant' && (
          <AiMentorPage user={currentUser} />
        )}
        {activeTab === 'playground' && (
          <CodePlayground
            user={currentUser}
            onBack={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'admin' && (
          userRole === 'owner' ? (
            <AdminDashboard />
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
                <Shield className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">دسترسی محدود به مدیر کل</h2>
              <p className="text-sm text-[#F3F4F6]/70">
                برای ورود به پنل مدیریت کل سیستم، لطفاً با حساب کاربری مدیریت (Owner) وارد شوید.
              </p>
              <button
                onClick={() => { setAuthMode('owner'); setAuthModalOpen(true); }}
                className="px-6 py-3 rounded-xl bg-[#6366F1] text-white font-bold text-sm shadow-lg hover:bg-[#6366F1]/90 transition-all"
              >
                ورود به عنوان مدیر
              </button>
            </div>
          )
        )}
      </main>

      {/* Complete Footer */}
      <footer className="bg-[#0F0D24] border-t border-[#6366F1]/30 pt-16 pb-12 mt-20 text-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">kodevra<span className="text-[#6366F1]">.ai</span></span>
            </div>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              پلتفرم پیشرفته یادگیری برنامه‌نویسی با پشتیبانی هوش مصنوعی، تمرین‌های زنده آنلاین و مسیرهای شغلی استاندارد صنعت فناوری.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('catalog')} className="hover:text-white transition-colors">
                  کاتالوگ دوره‌های تخصصی
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-assistant')} className="hover:text-white transition-colors">
                  دستیار هوشمند AI
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('pricing')} className="hover:text-white transition-colors">
                  تعرفه‌ها و پلن‌های اشتراک
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">امکانات پلتفرم</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('playground')} className="hover:text-white transition-colors">
                  محیط کدنویسی و تمرین آنلاین
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-white transition-colors">
                  داشبورد ارزیابی و پیشرفت
                </button>
              </li>
              <li>
                <button onClick={handleOpenAdmin} className="hover:text-white transition-colors">
                  پنل مدیریت سیستم
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">پشتیبانی و ارتباط</h4>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              تیم پشتیبانی ما ۲۴ ساعته آماده پاسخگویی به سوالات و راهنمایی شما در مسیر کدنویسی است.
            </p>
            <button
              onClick={() => alert('تیکت پشتیبانی شما ثبت شد. کارشناسان ما به زودی با شما تماس می‌گیرند.')}
              className="px-4 py-2 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 hover:bg-[#6366F1]/30 text-white text-xs font-bold transition-all"
            >
              ارسال درخواست پشتیبانی
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F3F4F6]/60">
          <p>© تمامی حقوق برای پلتفرم هوشمند کدورا (kodevra.ai) محفوظ است.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <span>حریم خصوصی کاربران</span>
            <span>قوانین استفاده از سرویس</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          initialMode={authMode}
          onClose={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
          onSuccess={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
        />
      )}

      {/* Profile Modal */}
      {profileModalOpen && currentUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1E1B4B] border border-[#6366F1]/50 rounded-2xl w-full max-w-md p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-4 left-4 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="w-14 h-14 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white font-bold text-xl shadow-lg">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{currentUser.name}</h3>
                <p className="text-xs text-white/70">{currentUser.email}</p>
                <span className="inline-block mt-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium">
                  حساب کاربری فعال
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-white/80">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">هدف یادگیری:</span>
                <span className="font-medium text-white">{currentUser.learningGoal || currentUser.goal || 'توسعه نرم‌افزار پیشرفته'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">زبان ترجیحی:</span>
                <span className="font-medium text-white">{currentUser.preferredLanguage || 'C# / Python'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">وضعیت اشتراک:</span>
                <span className="font-medium text-amber-400">
                  {currentUser.plan ? `${currentUser.plan.name} (${currentUser.plan.status === 'approved' ? 'تأیید شده' : 'در انتظار بررسی'})` : 'پلن رایگان'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  setActiveTab('dashboard');
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#6366F1] hover:bg-[#6366F1]/90 text-white font-bold text-xs shadow-lg transition-all"
              >
                مشاهده داشبورد کامل
              </button>
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  handleLogout();
                }}
                className="py-2.5 px-4 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold text-xs transition-all flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEFAULT_USER);
  const [userRole, setUserRole] = useState<string>('member');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedCourse, setSelectedCourse] = useState<Course>(() => COURSES?.[0] || {} as Course);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(() => COURSES?.[0]?.lessons?.[0] || {} as Lesson);
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'owner' | 'needsProfile'>('login');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [purchases, setPurchases] = useState<any[]>([]);

  // Sync auth on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const me = await auth.me();
      if (me && me.user) {
        setIsLoggedIn(true);
        setUserRole(me.role);
        setCurrentUser({
          ...DEFAULT_USER,
          ...(me.user as any),
          id: me.actorId || me.user.id || DEFAULT_USER.id,
          name: me.user.name || DEFAULT_USER.name,
          email: me.user.email || DEFAULT_USER.email,
          needsProfile: me.user.needsProfile || false,
          plan: me.user.plan
        });
        if (me.user.needsProfile) {
          setAuthMode('needsProfile');
          setAuthModalOpen(true);
        }
      } else {
        setIsLoggedIn(false);
        setUserRole('member');
      }
    } catch (err) {
      console.error('Auth check error:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
      setIsLoggedIn(false);
      setUserRole('member');
      setCurrentUser(DEFAULT_USER);
      setActiveTab('landing');
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenAdmin = async () => {
    try {
      const me = await auth.me();
      if (me && me.role === 'owner') {
        setActiveTab('admin');
      } else {
        setAuthMode('owner');
        setAuthModalOpen(true);
      }
    } catch {
      setAuthMode('owner');
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] font-sans antialiased selection:bg-[#6366F1] selection:text-white flex flex-col justify-between">
      {/* Top Professional Header */}
      <header className="sticky top-0 z-40 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#6366F1]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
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
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onStartLearning={() => setActiveTab('catalog')}
            onOpenAi={() => setActiveTab('ai-assistant')}
            onOpenPricing={() => setActiveTab('pricing')}
            onOpenAssessment={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'catalog' && (
          <CourseCatalog
            onSelectCourse={(course) => {
              setSelectedCourse(course);
              if (course.lessons && course.lessons.length > 0) {
                setSelectedLesson(course.lessons[0]);
              }
              setActiveTab('lesson');
            }}
          />
        )}
        {activeTab === 'lesson' && (
          <LessonPlayer
            course={selectedCourse}
            lesson={selectedLesson}
            onBack={() => setActiveTab('catalog')}
            onSelectLesson={(lesson) => setSelectedLesson(lesson)}
          />
        )}
        {activeTab === 'dashboard' && (
          <Dashboard user={currentUser} />
        )}
        {activeTab === 'pricing' && (
          <PricingPage
            user={currentUser}
            onPurchaseSuccess={() => {
              checkAuthStatus();
            }}
          />
        )}
        {activeTab === 'ai-assistant' && (
          <AiMentorPage user={currentUser} />
        )}
        {activeTab === 'playground' && (
          <CodePlayground
            user={currentUser}
            onBack={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'admin' && (
          userRole === 'owner' ? (
            <AdminDashboard />
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
                <Shield className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">دسترسی محدود به مدیر کل</h2>
              <p className="text-sm text-[#F3F4F6]/70">
                برای ورود به پنل مدیریت کل سیستم، لطفاً با حساب کاربری مدیریت (Owner) وارد شوید.
              </p>
              <button
                onClick={() => { setAuthMode('owner'); setAuthModalOpen(true); }}
                className="px-6 py-3 rounded-xl bg-[#6366F1] text-white font-bold text-sm shadow-lg hover:bg-[#6366F1]/90 transition-all"
              >
                ورود به عنوان مدیر
              </button>
            </div>
          )
        )}
      </main>

      {/* Complete Footer */}
      <footer className="bg-[#0F0D24] border-t border-[#6366F1]/30 pt-16 pb-12 mt-20 text-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">kodevra<span className="text-[#6366F1]">.ai</span></span>
            </div>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              پلتفرم پیشرفته یادگیری برنامه‌نویسی با پشتیبانی هوش مصنوعی، تمرین‌های زنده آنلاین و مسیرهای شغلی استاندارد صنعت فناوری.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('catalog')} className="hover:text-white transition-colors">
                  کاتالوگ دوره‌های تخصصی
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-assistant')} className="hover:text-white transition-colors">
                  دستیار هوشمند AI
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('pricing')} className="hover:text-white transition-colors">
                  تعرفه‌ها و پلن‌های اشتراک
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">امکانات پلتفرم</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('playground')} className="hover:text-white transition-colors">
                  محیط کدنویسی و تمرین آنلاین
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-white transition-colors">
                  داشبورد ارزیابی و پیشرفت
                </button>
              </li>
              <li>
                <button onClick={handleOpenAdmin} className="hover:text-white transition-colors">
                  پنل مدیریت سیستم
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">پشتیبانی و ارتباط</h4>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              تیم پشتیبانی ما ۲۴ ساعته آماده پاسخگویی به سوالات و راهنمایی شما در مسیر کدنویسی است.
            </p>
            <button
              onClick={() => alert('تیکت پشتیبانی شما ثبت شد. کارشناسان ما به زودی با شما تماس می‌گیرند.')}
              className="px-4 py-2 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 hover:bg-[#6366F1]/30 text-white text-xs font-bold transition-all"
            >
              ارسال درخواست پشتیبانی
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F3F4F6]/60">
          <p>© تمامی حقوق برای پلتفرم هوشمند کدورا (kodevra.ai) محفوظ است.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <span>حریم خصوصی کاربران</span>
            <span>قوانین استفاده از سرویس</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          initialMode={authMode}
          onClose={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
          onSuccess={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
        />
      )}

      {/* Profile Modal */}
      {profileModalOpen && currentUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1E1B4B] border border-[#6366F1]/50 rounded-2xl w-full max-w-md p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-4 left-4 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="w-14 h-14 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white font-bold text-xl shadow-lg">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{currentUser.name}</h3>
                <p className="text-xs text-white/70">{currentUser.email}</p>
                <span className="inline-block mt-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium">
                  حساب کاربری فعال
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-white/80">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">هدف یادگیری:</span>
                <span className="font-medium text-white">{currentUser.learningGoal || currentUser.goal || 'توسعه نرم‌افزار پیشرفته'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">زبان ترجیحی:</span>
                <span className="font-medium text-white">{currentUser.preferredLanguage || 'C# / Python'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">وضعیت اشتراک:</span>
                <span className="font-medium text-amber-400">
                  {currentUser.plan ? `${currentUser.plan.name} (${currentUser.plan.status === 'approved' ? 'تأیید شده' : 'در انتظار بررسی'})` : 'پلن رایگان'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  setActiveTab('dashboard');
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#6366F1] hover:bg-[#6366F1]/90 text-white font-bold text-xs shadow-lg transition-all"
              >
                مشاهده داشبورد کامل
              </button>
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  handleLogout();
                }}
                className="py-2.5 px-4 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold text-xs transition-all flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEFAULT_USER);
  const [userRole, setUserRole] = useState<string>('member');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedCourse, setSelectedCourse] = useState<Course>(() => COURSES?.[0] || {} as Course);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(() => COURSES?.[0]?.lessons?.[0] || {} as Lesson);
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'owner' | 'needsProfile'>('login');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [purchases, setPurchases] = useState<any[]>([]);

  // Sync auth on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const me = await auth.me();
      if (me && me.user) {
        setIsLoggedIn(true);
        setUserRole(me.role);
        setCurrentUser({
          ...DEFAULT_USER,
          ...(me.user as any),
          id: me.actorId || me.user.id || DEFAULT_USER.id,
          name: me.user.name || DEFAULT_USER.name,
          email: me.user.email || DEFAULT_USER.email,
          needsProfile: me.user.needsProfile || false,
          plan: me.user.plan
        });
        if (me.user.needsProfile) {
          setAuthMode('needsProfile');
          setAuthModalOpen(true);
        }
      } else {
        setIsLoggedIn(false);
        setUserRole('member');
      }
    } catch (err) {
      console.error('Auth check error:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
      setIsLoggedIn(false);
      setUserRole('member');
      setCurrentUser(DEFAULT_USER);
      setActiveTab('landing');
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenAdmin = async () => {
    try {
      const me = await auth.me();
      if (me && me.role === 'owner') {
        setActiveTab('admin');
      } else {
        setAuthMode('owner');
        setAuthModalOpen(true);
      }
    } catch {
      setAuthMode('owner');
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] font-sans antialiased selection:bg-[#6366F1] selection:text-white flex flex-col justify-between">
      {/* Top Professional Header */}
      <header className="sticky top-0 z-40 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#6366F1]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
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
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onStartLearning={() => setActiveTab('catalog')}
            onOpenAi={() => setActiveTab('ai-assistant')}
            onOpenPricing={() => setActiveTab('pricing')}
            onOpenAssessment={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'catalog' && (
          <CourseCatalog
            onSelectCourse={(course) => {
              setSelectedCourse(course);
              if (course.lessons && course.lessons.length > 0) {
                setSelectedLesson(course.lessons[0]);
              }
              setActiveTab('lesson');
            }}
          />
        )}
        {activeTab === 'lesson' && (
          <LessonPlayer
            course={selectedCourse}
            lesson={selectedLesson}
            onBack={() => setActiveTab('catalog')}
            onSelectLesson={(lesson) => setSelectedLesson(lesson)}
          />
        )}
        {activeTab === 'dashboard' && (
          <Dashboard user={currentUser} />
        )}
        {activeTab === 'pricing' && (
          <PricingPage
            user={currentUser}
            onPurchaseSuccess={() => {
              checkAuthStatus();
            }}
          />
        )}
        {activeTab === 'ai-assistant' && (
          <AiMentorPage user={currentUser} />
        )}
        {activeTab === 'playground' && (
          <CodePlayground
            user={currentUser}
            onBack={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'admin' && (
          userRole === 'owner' ? (
            <AdminDashboard />
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
                <Shield className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">دسترسی محدود به مدیر کل</h2>
              <p className="text-sm text-[#F3F4F6]/70">
                برای ورود به پنل مدیریت کل سیستم، لطفاً با حساب کاربری مدیریت (Owner) وارد شوید.
              </p>
              <button
                onClick={() => { setAuthMode('owner'); setAuthModalOpen(true); }}
                className="px-6 py-3 rounded-xl bg-[#6366F1] text-white font-bold text-sm shadow-lg hover:bg-[#6366F1]/90 transition-all"
              >
                ورود به عنوان مدیر
              </button>
            </div>
          )
        )}
      </main>

      {/* Complete Footer */}
      <footer className="bg-[#0F0D24] border-t border-[#6366F1]/30 pt-16 pb-12 mt-20 text-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">kodevra<span className="text-[#6366F1]">.ai</span></span>
            </div>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              پلتفرم پیشرفته یادگیری برنامه‌نویسی با پشتیبانی هوش مصنوعی، تمرین‌های زنده آنلاین و مسیرهای شغلی استاندارد صنعت فناوری.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('catalog')} className="hover:text-white transition-colors">
                  کاتالوگ دوره‌های تخصصی
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-assistant')} className="hover:text-white transition-colors">
                  دستیار هوشمند AI
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('pricing')} className="hover:text-white transition-colors">
                  تعرفه‌ها و پلن‌های اشتراک
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">امکانات پلتفرم</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('playground')} className="hover:text-white transition-colors">
                  محیط کدنویسی و تمرین آنلاین
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-white transition-colors">
                  داشبورد ارزیابی و پیشرفت
                </button>
              </li>
              <li>
                <button onClick={handleOpenAdmin} className="hover:text-white transition-colors">
                  پنل مدیریت سیستم
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">پشتیبانی و ارتباط</h4>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              تیم پشتیبانی ما ۲۴ ساعته آماده پاسخگویی به سوالات و راهنمایی شما در مسیر کدنویسی است.
            </p>
            <button
              onClick={() => alert('تیکت پشتیبانی شما ثبت شد. کارشناسان ما به زودی با شما تماس می‌گیرند.')}
              className="px-4 py-2 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 hover:bg-[#6366F1]/30 text-white text-xs font-bold transition-all"
            >
              ارسال درخواست پشتیبانی
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F3F4F6]/60">
          <p>© تمامی حقوق برای پلتفرم هوشمند کدورا (kodevra.ai) محفوظ است.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <span>حریم خصوصی کاربران</span>
            <span>قوانین استفاده از سرویس</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          initialMode={authMode}
          onClose={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
          onSuccess={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
        />
      )}

      {/* Profile Modal */}
      {profileModalOpen && currentUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1E1B4B] border border-[#6366F1]/50 rounded-2xl w-full max-w-md p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-4 left-4 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="w-14 h-14 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white font-bold text-xl shadow-lg">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{currentUser.name}</h3>
                <p className="text-xs text-white/70">{currentUser.email}</p>
                <span className="inline-block mt-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium">
                  حساب کاربری فعال
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-white/80">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">هدف یادگیری:</span>
                <span className="font-medium text-white">{currentUser.learningGoal || currentUser.goal || 'توسعه نرم‌افزار پیشرفته'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">زبان ترجیحی:</span>
                <span className="font-medium text-white">{currentUser.preferredLanguage || 'C# / Python'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">وضعیت اشتراک:</span>
                <span className="font-medium text-amber-400">
                  {currentUser.plan ? `${currentUser.plan.name} (${currentUser.plan.status === 'approved' ? 'تأیید شده' : 'در انتظار بررسی'})` : 'پلن رایگان'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  setActiveTab('dashboard');
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#6366F1] hover:bg-[#6366F1]/90 text-white font-bold text-xs shadow-lg transition-all"
              >
                مشاهده داشبورد کامل
              </button>
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  handleLogout();
                }}
                className="py-2.5 px-4 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold text-xs transition-all flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            </div>
          </div>
        </div>
      )}
    <SorkhAccountCenter login={true} admin={true} />
</div>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEFAULT_USER);
  const [userRole, setUserRole] = useState<string>('member');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedCourse, setSelectedCourse] = useState<Course>(() => COURSES?.[0] || {} as Course);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(() => COURSES?.[0]?.lessons?.[0] || {} as Lesson);
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'owner' | 'needsProfile'>('login');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [purchases, setPurchases] = useState<any[]>([]);

  // Sync auth on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const me = await auth.me();
      if (me && me.user) {
        setIsLoggedIn(true);
        setUserRole(me.role);
        setCurrentUser({
          ...DEFAULT_USER,
          ...(me.user as any),
          id: me.actorId || me.user.id || DEFAULT_USER.id,
          name: me.user.name || DEFAULT_USER.name,
          email: me.user.email || DEFAULT_USER.email,
          needsProfile: me.user.needsProfile || false,
          plan: me.user.plan
        });
        if (me.user.needsProfile) {
          setAuthMode('needsProfile');
          setAuthModalOpen(true);
        }
      } else {
        setIsLoggedIn(false);
        setUserRole('member');
      }
    } catch (err) {
      console.error('Auth check error:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
      setIsLoggedIn(false);
      setUserRole('member');
      setCurrentUser(DEFAULT_USER);
      setActiveTab('landing');
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenAdmin = async () => {
    try {
      const me = await auth.me();
      if (me && me.role === 'owner') {
        setActiveTab('admin');
      } else {
        setAuthMode('owner');
        setAuthModalOpen(true);
      }
    } catch {
      setAuthMode('owner');
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] font-sans antialiased selection:bg-[#6366F1] selection:text-white flex flex-col justify-between">
      {/* Top Professional Header */}
      <header className="sticky top-0 z-40 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#6366F1]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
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
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onStartLearning={() => setActiveTab('catalog')}
            onOpenAi={() => setActiveTab('ai-assistant')}
            onOpenPricing={() => setActiveTab('pricing')}
            onOpenAssessment={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'catalog' && (
          <CourseCatalog
            onSelectCourse={(course) => {
              setSelectedCourse(course);
              if (course.lessons && course.lessons.length > 0) {
                setSelectedLesson(course.lessons[0]);
              }
              setActiveTab('lesson');
            }}
          />
        )}
        {activeTab === 'lesson' && (
          <LessonPlayer
            course={selectedCourse}
            lesson={selectedLesson}
            onBack={() => setActiveTab('catalog')}
            onSelectLesson={(lesson) => setSelectedLesson(lesson)}
          />
        )}
        {activeTab === 'dashboard' && (
          <Dashboard user={currentUser} />
        )}
        {activeTab === 'pricing' && (
          <PricingPage
            user={currentUser}
            onPurchaseSuccess={() => {
              checkAuthStatus();
            }}
          />
        )}
        {activeTab === 'ai-assistant' && (
          <AiMentorPage user={currentUser} />
        )}
        {activeTab === 'playground' && (
          <CodePlayground
            user={currentUser}
            onBack={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'admin' && (
          userRole === 'owner' ? (
            <AdminDashboard />
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
                <Shield className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">دسترسی محدود به مدیر کل</h2>
              <p className="text-sm text-[#F3F4F6]/70">
                برای ورود به پنل مدیریت کل سیستم، لطفاً با حساب کاربری مدیریت (Owner) وارد شوید.
              </p>
              <button
                onClick={() => { setAuthMode('owner'); setAuthModalOpen(true); }}
                className="px-6 py-3 rounded-xl bg-[#6366F1] text-white font-bold text-sm shadow-lg hover:bg-[#6366F1]/90 transition-all"
              >
                ورود به عنوان مدیر
              </button>
            </div>
          )
        )}
      </main>

      {/* Complete Footer */}
      <footer className="bg-[#0F0D24] border-t border-[#6366F1]/30 pt-16 pb-12 mt-20 text-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">kodevra<span className="text-[#6366F1]">.ai</span></span>
            </div>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              پلتفرم پیشرفته یادگیری برنامه‌نویسی با پشتیبانی هوش مصنوعی، تمرین‌های زنده آنلاین و مسیرهای شغلی استاندارد صنعت فناوری.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('catalog')} className="hover:text-white transition-colors">
                  کاتالوگ دوره‌های تخصصی
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-assistant')} className="hover:text-white transition-colors">
                  دستیار هوشمند AI
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('pricing')} className="hover:text-white transition-colors">
                  تعرفه‌ها و پلن‌های اشتراک
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">امکانات پلتفرم</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('playground')} className="hover:text-white transition-colors">
                  محیط کدنویسی و تمرین آنلاین
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-white transition-colors">
                  داشبورد ارزیابی و پیشرفت
                </button>
              </li>
              <li>
                <button onClick={handleOpenAdmin} className="hover:text-white transition-colors">
                  پنل مدیریت سیستم
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">پشتیبانی و ارتباط</h4>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              تیم پشتیبانی ما ۲۴ ساعته آماده پاسخگویی به سوالات و راهنمایی شما در مسیر کدنویسی است.
            </p>
            <button
              onClick={() => alert('تیکت پشتیبانی شما ثبت شد. کارشناسان ما به زودی با شما تماس می‌گیرند.')}
              className="px-4 py-2 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 hover:bg-[#6366F1]/30 text-white text-xs font-bold transition-all"
            >
              ارسال درخواست پشتیبانی
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F3F4F6]/60">
          <p>© تمامی حقوق برای پلتفرم هوشمند کدورا (kodevra.ai) محفوظ است.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <span>حریم خصوصی کاربران</span>
            <span>قوانین استفاده از سرویس</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          initialMode={authMode}
          onClose={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
          onSuccess={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
        />
      )}

      {/* Profile Modal */}
      {profileModalOpen && currentUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1E1B4B] border border-[#6366F1]/50 rounded-2xl w-full max-w-md p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-4 left-4 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="w-14 h-14 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white font-bold text-xl shadow-lg">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{currentUser.name}</h3>
                <p className="text-xs text-white/70">{currentUser.email}</p>
                <span className="inline-block mt-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium">
                  حساب کاربری فعال
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-white/80">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">هدف یادگیری:</span>
                <span className="font-medium text-white">{currentUser.learningGoal || currentUser.goal || 'توسعه نرم‌افزار پیشرفته'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">زبان ترجیحی:</span>
                <span className="font-medium text-white">{currentUser.preferredLanguage || 'C# / Python'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">وضعیت اشتراک:</span>
                <span className="font-medium text-amber-400">
                  {currentUser.plan ? `${currentUser.plan.name} (${currentUser.plan.status === 'approved' ? 'تأیید شده' : 'در انتظار بررسی'})` : 'پلن رایگان'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  setActiveTab('dashboard');
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#6366F1] hover:bg-[#6366F1]/90 text-white font-bold text-xs shadow-lg transition-all"
              >
                مشاهده داشبورد کامل
              </button>
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  handleLogout();
                }}
                className="py-2.5 px-4 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold text-xs transition-all flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEFAULT_USER);
  const [userRole, setUserRole] = useState<string>('member');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedCourse, setSelectedCourse] = useState<Course>(() => COURSES?.[0] || {} as Course);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(() => COURSES?.[0]?.lessons?.[0] || {} as Lesson);
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'owner' | 'needsProfile'>('login');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [purchases, setPurchases] = useState<any[]>([]);

  // Sync auth on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const me = await auth.me();
      if (me && me.user) {
        setIsLoggedIn(true);
        setUserRole(me.role);
        setCurrentUser({
          ...DEFAULT_USER,
          ...(me.user as any),
          id: me.actorId || me.user.id || DEFAULT_USER.id,
          name: me.user.name || DEFAULT_USER.name,
          email: me.user.email || DEFAULT_USER.email,
          needsProfile: me.user.needsProfile || false,
          plan: me.user.plan
        });
        if (me.user.needsProfile) {
          setAuthMode('needsProfile');
          setAuthModalOpen(true);
        }
      } else {
        setIsLoggedIn(false);
        setUserRole('member');
      }
    } catch (err) {
      console.error('Auth check error:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
      setIsLoggedIn(false);
      setUserRole('member');
      setCurrentUser(DEFAULT_USER);
      setActiveTab('landing');
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenAdmin = async () => {
    try {
      const me = await auth.me();
      if (me && me.role === 'owner') {
        setActiveTab('admin');
      } else {
        setAuthMode('owner');
        setAuthModalOpen(true);
      }
    } catch {
      setAuthMode('owner');
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] font-sans antialiased selection:bg-[#6366F1] selection:text-white flex flex-col justify-between">
      {/* Top Professional Header */}
      <header className="sticky top-0 z-40 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#6366F1]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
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
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onStartLearning={() => setActiveTab('catalog')}
            onOpenAi={() => setActiveTab('ai-assistant')}
            onOpenPricing={() => setActiveTab('pricing')}
            onOpenAssessment={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'catalog' && (
          <CourseCatalog
            onSelectCourse={(course) => {
              setSelectedCourse(course);
              if (course.lessons && course.lessons.length > 0) {
                setSelectedLesson(course.lessons[0]);
              }
              setActiveTab('lesson');
            }}
          />
        )}
        {activeTab === 'lesson' && (
          <LessonPlayer
            course={selectedCourse}
            lesson={selectedLesson}
            onBack={() => setActiveTab('catalog')}
            onSelectLesson={(lesson) => setSelectedLesson(lesson)}
          />
        )}
        {activeTab === 'dashboard' && (
          <Dashboard user={currentUser} />
        )}
        {activeTab === 'pricing' && (
          <PricingPage
            user={currentUser}
            onPurchaseSuccess={() => {
              checkAuthStatus();
            }}
          />
        )}
        {activeTab === 'ai-assistant' && (
          <AiMentorPage user={currentUser} />
        )}
        {activeTab === 'playground' && (
          <CodePlayground
            user={currentUser}
            onBack={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'admin' && (
          userRole === 'owner' ? (
            <AdminDashboard />
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
                <Shield className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">دسترسی محدود به مدیر کل</h2>
              <p className="text-sm text-[#F3F4F6]/70">
                برای ورود به پنل مدیریت کل سیستم، لطفاً با حساب کاربری مدیریت (Owner) وارد شوید.
              </p>
              <button
                onClick={() => { setAuthMode('owner'); setAuthModalOpen(true); }}
                className="px-6 py-3 rounded-xl bg-[#6366F1] text-white font-bold text-sm shadow-lg hover:bg-[#6366F1]/90 transition-all"
              >
                ورود به عنوان مدیر
              </button>
            </div>
          )
        )}
      </main>

      {/* Complete Footer */}
      <footer className="bg-[#0F0D24] border-t border-[#6366F1]/30 pt-16 pb-12 mt-20 text-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">kodevra<span className="text-[#6366F1]">.ai</span></span>
            </div>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              پلتفرم پیشرفته یادگیری برنامه‌نویسی با پشتیبانی هوش مصنوعی، تمرین‌های زنده آنلاین و مسیرهای شغلی استاندارد صنعت فناوری.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('catalog')} className="hover:text-white transition-colors">
                  کاتالوگ دوره‌های تخصصی
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-assistant')} className="hover:text-white transition-colors">
                  دستیار هوشمند AI
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('pricing')} className="hover:text-white transition-colors">
                  تعرفه‌ها و پلن‌های اشتراک
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">امکانات پلتفرم</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('playground')} className="hover:text-white transition-colors">
                  محیط کدنویسی و تمرین آنلاین
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-white transition-colors">
                  داشبورد ارزیابی و پیشرفت
                </button>
              </li>
              <li>
                <button onClick={handleOpenAdmin} className="hover:text-white transition-colors">
                  پنل مدیریت سیستم
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">پشتیبانی و ارتباط</h4>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              تیم پشتیبانی ما ۲۴ ساعته آماده پاسخگویی به سوالات و راهنمایی شما در مسیر کدنویسی است.
            </p>
            <button
              onClick={() => alert('تیکت پشتیبانی شما ثبت شد. کارشناسان ما به زودی با شما تماس می‌گیرند.')}
              className="px-4 py-2 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 hover:bg-[#6366F1]/30 text-white text-xs font-bold transition-all"
            >
              ارسال درخواست پشتیبانی
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F3F4F6]/60">
          <p>© تمامی حقوق برای پلتفرم هوشمند کدورا (kodevra.ai) محفوظ است.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <span>حریم خصوصی کاربران</span>
            <span>قوانین استفاده از سرویس</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          initialMode={authMode}
          onClose={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
          onSuccess={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
        />
      )}

      {/* Profile Modal */}
      {profileModalOpen && currentUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1E1B4B] border border-[#6366F1]/50 rounded-2xl w-full max-w-md p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-4 left-4 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="w-14 h-14 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white font-bold text-xl shadow-lg">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{currentUser.name}</h3>
                <p className="text-xs text-white/70">{currentUser.email}</p>
                <span className="inline-block mt-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium">
                  حساب کاربری فعال
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-white/80">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">هدف یادگیری:</span>
                <span className="font-medium text-white">{currentUser.learningGoal || currentUser.goal || 'توسعه نرم‌افزار پیشرفته'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">زبان ترجیحی:</span>
                <span className="font-medium text-white">{currentUser.preferredLanguage || 'C# / Python'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">وضعیت اشتراک:</span>
                <span className="font-medium text-amber-400">
                  {currentUser.plan ? `${currentUser.plan.name} (${currentUser.plan.status === 'approved' ? 'تأیید شده' : 'در انتظار بررسی'})` : 'پلن رایگان'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  setActiveTab('dashboard');
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#6366F1] hover:bg-[#6366F1]/90 text-white font-bold text-xs shadow-lg transition-all"
              >
                مشاهده داشبورد کامل
              </button>
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  handleLogout();
                }}
                className="py-2.5 px-4 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold text-xs transition-all flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEFAULT_USER);
  const [userRole, setUserRole] = useState<string>('member');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedCourse, setSelectedCourse] = useState<Course>(() => COURSES?.[0] || {} as Course);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(() => COURSES?.[0]?.lessons?.[0] || {} as Lesson);
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'owner' | 'needsProfile'>('login');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [purchases, setPurchases] = useState<any[]>([]);

  // Sync auth on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const me = await auth.me();
      if (me && me.user) {
        setIsLoggedIn(true);
        setUserRole(me.role);
        setCurrentUser({
          ...DEFAULT_USER,
          ...(me.user as any),
          id: me.actorId || me.user.id || DEFAULT_USER.id,
          name: me.user.name || DEFAULT_USER.name,
          email: me.user.email || DEFAULT_USER.email,
          needsProfile: me.user.needsProfile || false,
          plan: me.user.plan
        });
        if (me.user.needsProfile) {
          setAuthMode('needsProfile');
          setAuthModalOpen(true);
        }
      } else {
        setIsLoggedIn(false);
        setUserRole('member');
      }
    } catch (err) {
      console.error('Auth check error:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
      setIsLoggedIn(false);
      setUserRole('member');
      setCurrentUser(DEFAULT_USER);
      setActiveTab('landing');
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenAdmin = async () => {
    try {
      const me = await auth.me();
      if (me && me.role === 'owner') {
        setActiveTab('admin');
      } else {
        setAuthMode('owner');
        setAuthModalOpen(true);
      }
    } catch {
      setAuthMode('owner');
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] font-sans antialiased selection:bg-[#6366F1] selection:text-white flex flex-col justify-between">
      {/* Top Professional Header */}
      <header className="sticky top-0 z-40 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#6366F1]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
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
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onStartLearning={() => setActiveTab('catalog')}
            onOpenAi={() => setActiveTab('ai-assistant')}
            onOpenPricing={() => setActiveTab('pricing')}
            onOpenAssessment={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'catalog' && (
          <CourseCatalog
            onSelectCourse={(course) => {
              setSelectedCourse(course);
              if (course.lessons && course.lessons.length > 0) {
                setSelectedLesson(course.lessons[0]);
              }
              setActiveTab('lesson');
            }}
          />
        )}
        {activeTab === 'lesson' && (
          <LessonPlayer
            course={selectedCourse}
            lesson={selectedLesson}
            onBack={() => setActiveTab('catalog')}
            onSelectLesson={(lesson) => setSelectedLesson(lesson)}
          />
        )}
        {activeTab === 'dashboard' && (
          <Dashboard user={currentUser} />
        )}
        {activeTab === 'pricing' && (
          <PricingPage
            user={currentUser}
            onPurchaseSuccess={() => {
              checkAuthStatus();
            }}
          />
        )}
        {activeTab === 'ai-assistant' && (
          <AiMentorPage user={currentUser} />
        )}
        {activeTab === 'playground' && (
          <CodePlayground
            user={currentUser}
            onBack={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'admin' && (
          userRole === 'owner' ? (
            <AdminDashboard />
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
                <Shield className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">دسترسی محدود به مدیر کل</h2>
              <p className="text-sm text-[#F3F4F6]/70">
                برای ورود به پنل مدیریت کل سیستم، لطفاً با حساب کاربری مدیریت (Owner) وارد شوید.
              </p>
              <button
                onClick={() => { setAuthMode('owner'); setAuthModalOpen(true); }}
                className="px-6 py-3 rounded-xl bg-[#6366F1] text-white font-bold text-sm shadow-lg hover:bg-[#6366F1]/90 transition-all"
              >
                ورود به عنوان مدیر
              </button>
            </div>
          )
        )}
      </main>

      {/* Complete Footer */}
      <footer className="bg-[#0F0D24] border-t border-[#6366F1]/30 pt-16 pb-12 mt-20 text-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">kodevra<span className="text-[#6366F1]">.ai</span></span>
            </div>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              پلتفرم پیشرفته یادگیری برنامه‌نویسی با پشتیبانی هوش مصنوعی، تمرین‌های زنده آنلاین و مسیرهای شغلی استاندارد صنعت فناوری.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('catalog')} className="hover:text-white transition-colors">
                  کاتالوگ دوره‌های تخصصی
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-assistant')} className="hover:text-white transition-colors">
                  دستیار هوشمند AI
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('pricing')} className="hover:text-white transition-colors">
                  تعرفه‌ها و پلن‌های اشتراک
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">امکانات پلتفرم</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('playground')} className="hover:text-white transition-colors">
                  محیط کدنویسی و تمرین آنلاین
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-white transition-colors">
                  داشبورد ارزیابی و پیشرفت
                </button>
              </li>
              <li>
                <button onClick={handleOpenAdmin} className="hover:text-white transition-colors">
                  پنل مدیریت سیستم
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">پشتیبانی و ارتباط</h4>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              تیم پشتیبانی ما ۲۴ ساعته آماده پاسخگویی به سوالات و راهنمایی شما در مسیر کدنویسی است.
            </p>
            <button
              onClick={() => alert('تیکت پشتیبانی شما ثبت شد. کارشناسان ما به زودی با شما تماس می‌گیرند.')}
              className="px-4 py-2 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 hover:bg-[#6366F1]/30 text-white text-xs font-bold transition-all"
            >
              ارسال درخواست پشتیبانی
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F3F4F6]/60">
          <p>© تمامی حقوق برای پلتفرم هوشمند کدورا (kodevra.ai) محفوظ است.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <span>حریم خصوصی کاربران</span>
            <span>قوانین استفاده از سرویس</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          initialMode={authMode}
          onClose={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
          onSuccess={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
        />
      )}

      {/* Profile Modal */}
      {profileModalOpen && currentUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1E1B4B] border border-[#6366F1]/50 rounded-2xl w-full max-w-md p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-4 left-4 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="w-14 h-14 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white font-bold text-xl shadow-lg">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{currentUser.name}</h3>
                <p className="text-xs text-white/70">{currentUser.email}</p>
                <span className="inline-block mt-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium">
                  حساب کاربری فعال
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-white/80">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">هدف یادگیری:</span>
                <span className="font-medium text-white">{currentUser.learningGoal || currentUser.goal || 'توسعه نرم‌افزار پیشرفته'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">زبان ترجیحی:</span>
                <span className="font-medium text-white">{currentUser.preferredLanguage || 'C# / Python'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">وضعیت اشتراک:</span>
                <span className="font-medium text-amber-400">
                  {currentUser.plan ? `${currentUser.plan.name} (${currentUser.plan.status === 'approved' ? 'تأیید شده' : 'در انتظار بررسی'})` : 'پلن رایگان'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  setActiveTab('dashboard');
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#6366F1] hover:bg-[#6366F1]/90 text-white font-bold text-xs shadow-lg transition-all"
              >
                مشاهده داشبورد کامل
              </button>
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  handleLogout();
                }}
                className="py-2.5 px-4 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold text-xs transition-all flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            </div>
          </div>
        </div>
      )}
    <SorkhAccountCenter login={true} admin={true} />
</div>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEFAULT_USER);
  const [userRole, setUserRole] = useState<string>('member');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedCourse, setSelectedCourse] = useState<Course>(() => COURSES?.[0] || {} as Course);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(() => COURSES?.[0]?.lessons?.[0] || {} as Lesson);
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'owner' | 'needsProfile'>('login');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [purchases, setPurchases] = useState<any[]>([]);

  // Sync auth on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const me = await auth.me();
      if (me && me.user) {
        setIsLoggedIn(true);
        setUserRole(me.role);
        setCurrentUser({
          ...DEFAULT_USER,
          ...(me.user as any),
          id: me.actorId || me.user.id || DEFAULT_USER.id,
          name: me.user.name || DEFAULT_USER.name,
          email: me.user.email || DEFAULT_USER.email,
          needsProfile: me.user.needsProfile || false,
          plan: me.user.plan
        });
        if (me.user.needsProfile) {
          setAuthMode('needsProfile');
          setAuthModalOpen(true);
        }
      } else {
        setIsLoggedIn(false);
        setUserRole('member');
      }
    } catch (err) {
      console.error('Auth check error:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
      setIsLoggedIn(false);
      setUserRole('member');
      setCurrentUser(DEFAULT_USER);
      setActiveTab('landing');
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenAdmin = async () => {
    try {
      const me = await auth.me();
      if (me && me.role === 'owner') {
        setActiveTab('admin');
      } else {
        setAuthMode('owner');
        setAuthModalOpen(true);
      }
    } catch {
      setAuthMode('owner');
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] font-sans antialiased selection:bg-[#6366F1] selection:text-white flex flex-col justify-between">
      {/* Top Professional Header */}
      <header className="sticky top-0 z-40 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#6366F1]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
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
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onStartLearning={() => setActiveTab('catalog')}
            onOpenAi={() => setActiveTab('ai-assistant')}
            onOpenPricing={() => setActiveTab('pricing')}
            onOpenAssessment={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'catalog' && (
          <CourseCatalog
            onSelectCourse={(course) => {
              setSelectedCourse(course);
              if (course.lessons && course.lessons.length > 0) {
                setSelectedLesson(course.lessons[0]);
              }
              setActiveTab('lesson');
            }}
          />
        )}
        {activeTab === 'lesson' && (
          <LessonPlayer
            course={selectedCourse}
            lesson={selectedLesson}
            onBack={() => setActiveTab('catalog')}
            onSelectLesson={(lesson) => setSelectedLesson(lesson)}
          />
        )}
        {activeTab === 'dashboard' && (
          <Dashboard user={currentUser} />
        )}
        {activeTab === 'pricing' && (
          <PricingPage
            user={currentUser}
            onPurchaseSuccess={() => {
              checkAuthStatus();
            }}
          />
        )}
        {activeTab === 'ai-assistant' && (
          <AiMentorPage user={currentUser} />
        )}
        {activeTab === 'playground' && (
          <CodePlayground
            user={currentUser}
            onBack={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'admin' && (
          userRole === 'owner' ? (
            <AdminDashboard />
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
                <Shield className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">دسترسی محدود به مدیر کل</h2>
              <p className="text-sm text-[#F3F4F6]/70">
                برای ورود به پنل مدیریت کل سیستم، لطفاً با حساب کاربری مدیریت (Owner) وارد شوید.
              </p>
              <button
                onClick={() => { setAuthMode('owner'); setAuthModalOpen(true); }}
                className="px-6 py-3 rounded-xl bg-[#6366F1] text-white font-bold text-sm shadow-lg hover:bg-[#6366F1]/90 transition-all"
              >
                ورود به عنوان مدیر
              </button>
            </div>
          )
        )}
      </main>

      {/* Complete Footer */}
      <footer className="bg-[#0F0D24] border-t border-[#6366F1]/30 pt-16 pb-12 mt-20 text-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">kodevra<span className="text-[#6366F1]">.ai</span></span>
            </div>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              پلتفرم پیشرفته یادگیری برنامه‌نویسی با پشتیبانی هوش مصنوعی، تمرین‌های زنده آنلاین و مسیرهای شغلی استاندارد صنعت فناوری.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('catalog')} className="hover:text-white transition-colors">
                  کاتالوگ دوره‌های تخصصی
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-assistant')} className="hover:text-white transition-colors">
                  دستیار هوشمند AI
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('pricing')} className="hover:text-white transition-colors">
                  تعرفه‌ها و پلن‌های اشتراک
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">امکانات پلتفرم</h4>
            <ul className="space-y-2 text-xs text-[#F3F4F6]/70">
              <li>
                <button onClick={() => setActiveTab('playground')} className="hover:text-white transition-colors">
                  محیط کدنویسی و تمرین آنلاین
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-white transition-colors">
                  داشبورد ارزیابی و پیشرفت
                </button>
              </li>
              <li>
                <button onClick={handleOpenAdmin} className="hover:text-white transition-colors">
                  پنل مدیریت سیستم
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white border-r-2 border-[#6366F1] pr-2">پشتیبانی و ارتباط</h4>
            <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
              تیم پشتیبانی ما ۲۴ ساعته آماده پاسخگویی به سوالات و راهنمایی شما در مسیر کدنویسی است.
            </p>
            <button
              onClick={() => alert('تیکت پشتیبانی شما ثبت شد. کارشناسان ما به زودی با شما تماس می‌گیرند.')}
              className="px-4 py-2 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 hover:bg-[#6366F1]/30 text-white text-xs font-bold transition-all"
            >
              ارسال درخواست پشتیبانی
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F3F4F6]/60">
          <p>© تمامی حقوق برای پلتفرم هوشمند کدورا (kodevra.ai) محفوظ است.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <span>حریم خصوصی کاربران</span>
            <span>قوانین استفاده از سرویس</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          initialMode={authMode}
          onClose={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
          onSuccess={() => {
            setAuthModalOpen(false);
            checkAuthStatus();
          }}
        />
      )}

      {/* Profile Modal */}
      {profileModalOpen && currentUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1E1B4B] border border-[#6366F1]/50 rounded-2xl w-full max-w-md p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-4 left-4 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="w-14 h-14 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white font-bold text-xl shadow-lg">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{currentUser.name}</h3>
                <p className="text-xs text-white/70">{currentUser.email}</p>
                <span className="inline-block mt-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium">
                  حساب کاربری فعال
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-white/80">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">هدف یادگیری:</span>
                <span className="font-medium text-white">{currentUser.learningGoal || currentUser.goal || 'توسعه نرم‌افزار پیشرفته'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">زبان ترجیحی:</span>
                <span className="font-medium text-white">{currentUser.preferredLanguage || 'C# / Python'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/60">وضعیت اشتراک:</span>
                <span className="font-medium text-amber-400">
                  {currentUser.plan ? `${currentUser.plan.name} (${currentUser.plan.status === 'approved' ? 'تأیید شده' : 'در انتظار بررسی'})` : 'پلن رایگان'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  setActiveTab('dashboard');
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#6366F1] hover:bg-[#6366F1]/90 text-white font-bold text-xs shadow-lg transition-all"
              >
                مشاهده داشبورد کامل
              </button>
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  handleLogout();
                }}
                className="py-2.5 px-4 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold text-xs transition-all flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
