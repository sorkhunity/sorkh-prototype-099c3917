import OrganizationServices from "./OrganizationServices";
import React from 'react';
import { 
  Code2, Sparkles, BookOpen, User, 
  Crown, LogOut, Terminal, Layers, HelpCircle, ArrowRight
} from 'lucide-react';
import { Persona } from '../types';
import { PERSONAS } from '../data/mockData';

interface NavbarProps {
  currentPersona: Persona;
  onSwitchPersona: (personaId: 'ali' | 'sara') => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenAssessment: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPersona = {}, onSwitchPersona, activeTab, onTabChange, onOpenAssessment }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#1E1B4B]/90 backdrop-blur-md border-b border-[#6366F1]/30 text-[#F3F4F6]">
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

        {/* Right side: Persona Switcher & Assessment Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAssessment}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-xs font-semibold text-indigo-200 transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            تست هوشمند تعیین سطح
          </button>

          {/* Persona Switcher Dropdown / Toggle */}
          <div className="flex items-center gap-2 bg-[#6366F1]/20 border border-[#6366F1]/40 rounded-xl p-1">
            <button
              onClick={() => onSwitchPersona?.('ali')}
              className={`flex items-center gap-2 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                currentPersona.id === 'ali'
                  ? 'bg-[#6366F1] text-white shadow'
                  : 'text-indigo-300 hover:text-white'
              }`}
              title="تغییر به کاربر: علی (دانشجو)"
            >
              <img 
                src="/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg" 
                alt="علی" 
                className="w-5 h-5 rounded-full object-cover border border-white/40"
              />
              <span>علی (دانشجو)</span>
            </button>
            <button
              onClick={() => onSwitchPersona?.('sara')}
              className={`flex items-center gap-2 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                currentPersona.id === 'sara'
                  ? 'bg-[#6366F1] text-white shadow'
                  : 'text-indigo-300 hover:text-white'
              }`}
              title="تغییر به کاربر: سارا (کارمند)"
            >
              <img 
                src="/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg" 
                alt="سارا" 
                className="w-5 h-5 rounded-full object-cover border border-white/40"
              />
              <span>سارا (شاغل)</span>
            </button>
          </div>

        </div>

      </div>
    <OrganizationServices business={"عنوان محصول: پلتفرم هوشمند آموزش و یادگی"} />
</header>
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
          <h4 className="font-bold text-sm text-white mb-3">پشتیبانی و ارتباط</h4>
          <p className="text-sm text-indigo-200/70 mb-3">
            همیشه در کنار شما هستیم تا بدون سردرگمی وارد بازار کار شوید.
          </p>
          <div className="px-3 py-2 rounded-lg bg-[#6366F1]/20 border border-[#6366F1]/40 text-xs text-indigo-200 text-center font-medium">
            پشتیبانی ۲۴ ساعته هوش مصنوعی kodevra
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-[#6366F1]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-indigo-300">
        <p>© ۱۴۰۳ kodevra.ai — تمامی حقوق محفوظ است.</p>
        <p className="mt-2 sm:mt-0">توسعه یافته با ❤️ برای برنامه‌نویسان آینده ایران</p>
      </div>
    </footer>
  );
};
