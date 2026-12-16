import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Sparkles, BookOpen, GraduationCap, CreditCard, LayoutDashboard, Menu, X, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { OrganizationServices } from './OrganizationServices';

interface NavbarProps {
  currentUser: UserProfile;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenAssessment: () => void;
  isLoggedIn: boolean;
  onLoginClick: () => void;
  onLogout: () => void;
}

export function Navbar({ currentUser = {}, activeTab, onTabChange, onOpenAssessment, isLoggedIn, onLoginClick, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#6366F1]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => { onTabChange?.('landing'); setMobileMenuOpen(false); }}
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

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-2">
          <button
            onClick={() => onTabChange?.('landing')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'landing'
                ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/30'
                : 'text-[#F3F4F6]/80 hover:text-white hover:bg-[#6366F1]/20'
            }`}
          >
            صفحه اصلی
          </button>
          
          <button
            onClick={() => onTabChange?.('ai-assistant')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'ai-assistant'
                ? 'bg-gradient-to-r from-amber-500 to-indigo-600 text-white shadow-md shadow-amber-500/30'
                : 'text-amber-300 hover:text-white hover:bg-amber-500/10 border border-amber-500/30'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            دستیار هوشمند AI
          </button>
          
          <button
            onClick={() => onTabChange?.('catalog')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'catalog' || activeTab === 'lesson'
                ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/30'
                : 'text-[#F3F4F6]/80 hover:text-white hover:bg-[#6366F1]/20'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            کاتالوگ دوره‌ها
          </button>

          <button
            onClick={() => onTabChange?.('pricing')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'pricing'
                ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/30'
                : 'text-[#F3F4F6]/80 hover:text-white hover:bg-[#6366F1]/20'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            تعرفه‌ها و اشتراک
          </button>
        </nav>

        {/* Action Area: Auth state vs Dashboard */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenAssessment}
            className="px-4 py-2 rounded-xl text-sm font-semibold border border-[#6366F1] text-[#F3F4F6] hover:bg-[#6366F1]/20 transition-all flex items-center gap-2"
          >
            <GraduationCap className="w-4 h-4 text-[#F3F4F6]" />
            تعیین سطح هوشمند
          </button>

          {isLoggedIn ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-3 px-3 py-2 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 hover:bg-[#6366F1]/30 transition-all text-right"
              >
                <div className="w-9 h-9 rounded-full bg-[#6366F1] flex items-center justify-center text-white font-bold text-sm shadow">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-sm font-bold text-white leading-none">{currentUser.name}</span>
                  <span className="block text-[10px] text-[#F3F4F6]/70 mt-1">حساب کاربری فعال</span>
                </div>
              </button>

              {userMenuOpen && (
                <div className="absolute left-0 mt-2 w-56 rounded-2xl bg-[#1E1B4B] border border-[#6366F1]/40 shadow-2xl py-2 z-50">
                  <button
                    onClick={() => {
                      onTabChange?.('dashboard');
                      setUserMenuOpen(false);
                    }}
                    className="w-full text-right px-4 py-2.5 text-sm text-white hover:bg-[#6366F1]/30 flex items-center gap-3 transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#F3F4F6]" />
                    داشبورد شخصی
                  </button>
                  <div className="border-t border-[#6366F1]/30 my-1"></div>
                  <button
                    onClick={() => {
                      onLogout?.();
                      setUserMenuOpen(false);
                    }}
                    className="w-full text-right px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-3 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    خروج از حساب
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="px-5 py-2.5 rounded-xl text-sm font-bold bg-[#F3F4F6] text-[#1E1B4B] hover:bg-white transition-all shadow-lg shadow-white/10 flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              ورود / ثبت‌نام
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-[#F3F4F6] hover:bg-[#6366F1]/20"
            aria-label="منوی موبایل"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1E1B4B] border-b border-[#6366F1]/40 px-4 pt-3 pb-6 space-y-3">
          <button
            onClick={() => { onTabChange?.('landing'); setMobileMenuOpen(false); }}
            className={`w-full text-right px-4 py-3 rounded-xl text-sm font-medium ${
              activeTab === 'landing' ? 'bg-[#6366F1] text-white' : 'text-[#F3F4F6] hover:bg-[#6366F1]/20'
            }`}
          >
            صفحه اصلی
          </button>
          <button
            onClick={() => { onTabChange?.('catalog'); setMobileMenuOpen(false); }}
            className={`w-full text-right px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3 ${
              activeTab === 'catalog' ? 'bg-[#6366F1] text-white' : 'text-[#F3F4F6] hover:bg-[#6366F1]/20'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            کاتالوگ دوره‌ها
          </button>
          <button
            onClick={() => { onTabChange?.('pricing'); setMobileMenuOpen(false); }}
            className={`w-full text-right px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3 ${
              activeTab === 'pricing' ? 'bg-[#6366F1] text-white' : 'text-[#F3F4F6] hover:bg-[#6366F1]/20'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            تعرفه‌ها و اشتراک
          </button>
          <button
            onClick={() => { onOpenAssessment?.(); setMobileMenuOpen(false); }}
            className={`w-full text-right px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3 text-[#F3F4F6] bg-[#6366F1]/20 border border-[#6366F1]/40`}
          >
            <GraduationCap className="w-4 h-4" />
            تعیین سطح هوشمند
          </button>

          <div className="pt-2 border-t border-[#6366F1]/30">
            {isLoggedIn ? (
              <div className="space-y-2">
                <div className="px-4 py-2 flex items-center gap-3 bg-[#6366F1]/20 rounded-xl">
                  <UserIcon className="w-5 h-5 text-[#F3F4F6]" />
                  <span className="text-sm font-bold text-white">{currentUser.name || 'کاربر گرامی'}</span>
                </div>
                <button
                  onClick={() => { onTabChange?.('dashboard'); setMobileMenuOpen(false); }}
                  className="w-full text-right px-4 py-3 rounded-xl text-sm font-medium bg-[#6366F1] text-white flex items-center gap-3"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  داشبورد شخصی
                </button>
                <button
                  onClick={() => { onLogout?.(); setMobileMenuOpen(false); }}
                  className="w-full text-right px-4 py-3 rounded-xl text-sm font-medium text-red-400 bg-red-500/10 flex items-center gap-3"
                >
                  <LogOut className="w-4 h-4" />
                  خروج از حساب
                </button>
              </div>
            ) : (
              <button
                onClick={() => { onLoginClick?.(); setMobileMenuOpen(false); }}
                className="w-full text-center px-4 py-3 rounded-xl text-sm font-bold bg-[#F3F4F6] text-[#FFFFFF] flex items-center justify-center gap-2 shadow-md"
              >
                <LogIn className="w-4 h-4" />
                ورود / ثبت‌نام
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#1E1B4B] border-t border-[#6366F1]/30 text-[#F3F4F6]/70 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white font-bold shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white">kodevra<span className="text-[#6366F1]">.ai</span></span>
          </div>
          <p className="text-sm text-[#F3F4F6]/80 leading-relaxed mb-4">
            پلتفرم هوشمند آموزش برنامه‌نویسی با مسیر شخصی‌سازی شده، دستیار رفع باگ هوش مصنوعی و پروژه‌های واقعی بازار کار.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">مسیرهای یادگیری</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#catalog" className="hover:text-white transition-colors">جاوااسکریپت و فرانت‌اند</a></li>
            <li><a href="#catalog" className="hover:text-white transition-colors">پایتون و هوش مصنوعی</a></li>
            <li><a href="#catalog" className="hover:text-white transition-colors">ری‌اکت و نکست‌جی‌اس</a></li>
            <li><a href="#catalog" className="hover:text-white transition-colors">طراحی الگوریتم و ساختمان داده</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">ابزارهای هوشمند</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#assessment" className="hover:text-white transition-colors">تعیین سطح آنلاین</a></li>
            <li><a href="#assistant" className="hover:text-white transition-colors">دستیار رفع باگ ۲۴ ساعته</a></li>
            <li><a href="#review" className="hover:text-white transition-colors">کدریویو هوشمند</a></li>
            <li><a href="#pricing" className="hover:text-white transition-colors">تعرفه‌ها و اشتراک‌ها</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">سازمان‌ها و کسب‌وکارها</h4>
          <OrganizationServices />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-[#6366F1]/20 text-center text-xs text-[#F3F4F6]/50">
        © تمامی حقوق برای پلتفرم هوشمند kodevra.ai محفوظ است. طراحی شده با هوش مصنوعی برای نسل آینده برنامه‌نویسان.
      </div>
    </footer>
  );
}
