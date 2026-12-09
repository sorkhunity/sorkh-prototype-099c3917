import OrganizationServices from "./OrganizationServices";
import React, { useState } from 'react';
import { Terminal, Sparkles, Crown, LogIn, User, Lock, Mail, X } from 'lucide-react';
import { Persona } from '../types';

interface NavbarProps {
  currentPersona: Persona;
  onSwitchPersona: (personaId: 'ali' | 'sara') => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenAssessment: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPersona = {}, onSwitchPersona, activeTab, onTabChange, onOpenAssessment }) => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoggedIn(true);
    setIsLoginModalOpen(false);
    // Switch to ali or sara based on email for realistic demo
    if (email.includes('sara')) {
      onSwitchPersona?.('sara');
    } else {
      onSwitchPersona?.('ali');
    }
    onTabChange?.('dashboard');
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#6366F1]/30 text-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onTabChange?.('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6366F1] to-indigo-500 flex items-center justify-center shadow-lg shadow-[#6366F1]/30">
              <Terminal className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-xl tracking-tight bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
                  kodevra
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#6366F1] text-white">
                  ai
                </span>
              </div>
              <p className="text-[10px] text-indigo-300 font-medium">پلتفرم هوشمند یادگیری برنامه‌نویسی</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#6366F1]/10 p-1 rounded-xl border border-[#6366F1]/30">
            <button
              onClick={() => onTabChange?.('dashboard')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-[#6366F1] text-white shadow-md'
                  : 'text-indigo-200 hover:text-white hover:bg-white/5'
              }`}
            >
              داشبورد من
            </button>
            <button
              onClick={() => onTabChange?.('catalog')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'catalog'
                  ? 'bg-[#6366F1] text-white shadow-md'
                  : 'text-indigo-200 hover:text-white hover:bg-white/5'
              }`}
            >
              کاتالوگ دوره‌ها
            </button>
            <button
              onClick={() => onTabChange?.('pricing')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'pricing'
                  ? 'bg-[#6366F1] text-white shadow-md'
                  : 'text-indigo-200 hover:text-white hover:bg-white/5'
              }`}
            >
              <Crown className="w-4 h-4 text-amber-400" />
              تعرفه اشتراک
            </button>
          </nav>

          {/* Right side: Assessment & Login / User Dashboard */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAssessment}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-xs font-semibold text-indigo-200 transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              تست هوشمند تعیین سطح
            </button>

            {isLoggedIn ? (
              <div 
                onClick={() => onTabChange?.('dashboard')}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 hover:bg-[#6366F1]/30 cursor-pointer transition"
                title="مشاهده داشبورد اختصاصی"
              >
                <img 
                  src={currentPersona.avatar} 
                  alt={currentPersona.name} 
                  className="w-7 h-7 rounded-full object-cover border-2 border-indigo-400"
                />
                <div className="hidden sm:block text-start">
                  <div className="text-xs font-bold text-white flex items-center gap-1">
                    {currentPersona.name}
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                  </div>
                  <div className="text-[10px] text-indigo-300 truncate max-w-[100px]">{currentPersona.roleTitle}</div>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6366F1] hover:bg-indigo-600 text-white text-xs font-bold shadow-lg shadow-[#6366F1]/30 transition"
              >
                <LogIn className="w-4 h-4" />
                <span>ورود به حساب</span>
              </button>
            )}
          </div>

        </div>
      <OrganizationServices />
</header>

      {/* Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#1E1B4B] border border-[#6366F1]/40 w-full max-w-md rounded-2xl p-6 shadow-2xl relative">
            <button
              onClick={() => setIsLoginModalOpen(false)}
              className="absolute top-4 left-4 p-1 rounded-lg text-indigo-300 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#6366F1] to-indigo-500 flex items-center justify-center shadow-lg">
                <LogIn className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">ورود به پلتفرم kodevra.ai</h3>
                <p className="text-xs text-indigo-300">ایمیل و رمز عبور خود را وارد کنید تا به داشبورد شخصی‌سازی شده دسترسی پیدا کنید</p>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-indigo-200 mb-1.5">ایمیل سازمانی یا شخصی</label>
                <div className="relative">
                  <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-indigo-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@kodevra.ai"
                    className="w-full bg-[#1E1B4B] border border-[#6366F1]/40 rounded-xl pr-10 pl-4 py-2.5 text-sm text-white placeholder-indigo-400/50 focus:outline-none focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/30 transition"
                  />
                </div>
                <p className="text-[10px] text-indigo-300/70 mt-1">پیشنهاد: ali@kodevra.ai یا sara@kodevra.ai</p>
              </div>

              <div>
                <label className="block text-xs font-medium text-indigo-200 mb-1.5">رمز عبور</label>
                <div className="relative">
                  <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-indigo-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#1E1B4B] border border-[#6366F1]/40 rounded-xl pr-10 pl-4 py-2.5 text-sm text-white placeholder-indigo-400/50 focus:outline-none focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/30 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#6366F1] hover:bg-indigo-600 text-white font-bold text-sm shadow-lg shadow-[#6366F1]/40 transition flex items-center justify-center gap-2 mt-2"
              >
                <span>ورود به داشبورد من</span>
                <Terminal className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 text-center border-t border-[#6366F1]/20 pt-4">
              <p className="text-xs text-indigo-300">
                حساب کاربری ندارید؟{' '}
                <button 
                  onClick={() => {
                    setIsLoginModalOpen(false);
                    onOpenAssessment?.();
                  }}
                  className="text-white font-bold hover:underline"
                >
                  با تست تعیین سطح شروع کنید
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E1B4B] border-t border-[#6366F1]/20 text-[#F3F4F6] py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#6366F1] flex items-center justify-center">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-white">kodevra.ai</span>
          </div>
          <p className="text-sm text-indigo-200/80 leading-relaxed">
            پلتفرم هوشمند آموزش برنامه‌نویسی با مسیر یادگیری شخصی‌سازی شده و دستیار رفع باگ تخصصی زبان فارسی.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-sm text-white mb-3">مسیرهای یادگیری</h4>
          <ul className="space-y-2 text-sm text-indigo-200/70">
            <li className="hover:text-white cursor-pointer transition">جاوااسکریپت و فرانت‌اند</li>
            <li className="hover:text-white cursor-pointer transition">پایتون و هوش مصنوعی</li>
            <li className="hover:text-white cursor-pointer transition">ری‌اکت و نکست‌جی‌اس</li>
            <li className="hover:text-white cursor-pointer transition">طراحی UI/UX پیشرفته</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm text-white mb-3">ابزارهای هوشمند</h4>
          <ul className="space-y-2 text-sm text-indigo-200/70">
            <li className="hover:text-white cursor-pointer transition">تست تعیین سطح هوشمند</li>
            <li className="hover:text-white cursor-pointer transition">دستیار رفع خطای فارسی</li>
            <li className="hover:text-white cursor-pointer transition">کدریویو اتوماتیک هوش مصنوعی</li>
            <li className="hover:text-white cursor-pointer transition">نقشه راه پویا</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm text-white mb-3">ارتباط با ما</h4>
          <p className="text-sm text-indigo-200/70 mb-3">تهران، خیابان دانشگاه، مرکز نوآوری kodevra</p>
          <p className="text-sm text-indigo-200/70">پشتیبانی ۲۴ ساعته تلگرام: @kodevra_support</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6366F1]/20 mt-8 pt-6 text-center text-xs text-indigo-300">
        تمامی حقوق برای پلتفرم هوشمند آموزش برنامه‌نویسی kodevra.ai محفوظ است. © ۱۴۰۳
      </div>
    </footer>
  );
};
