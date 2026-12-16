import React from 'react';
import { Sparkles, ArrowRight, Play, CheckCircle2, Code2, ShieldCheck, Terminal, Cpu, Award } from 'lucide-react';
import { Persona } from '../types';

interface LandingPageProps {
  currentPersona: Persona;
  onStartAssessment: () => void;
  onExploreCourses: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ currentPersona = {}, onStartAssessment, onExploreCourses }) => {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/40 via-transparent to-transparent pointer-events-none rounded-3xl" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-start">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-indigo-900/60 border border-[#6366F1]/40 text-indigo-200 text-xs font-bold shadow-lg">
              <Sparkles className="w-4 h-4 text-[#F3F4F6] animate-pulse" />
              <span>پلتفرم هوشمند آموزش برنامه‌نویسی با AI</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
              برنامه‌نویسی رو با مسیر خودت یاد بگیر!
            </h1>

            <p className="text-base sm:text-lg text-indigo-200 leading-relaxed max-w-2xl font-medium">
              KODEVRA سطح تو رو می‌شناسه، مسیر یادگیری اختصاصی می‌سازه و با هوش مصنوعی تا ساخت اولین پروژه واقعی همراهته.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onStartAssessment}
                className="px-8 py-4 rounded-2xl bg-[#F3F4F6] text-[#1E1B4B] hover:bg-white font-black text-base shadow-2xl shadow-indigo-900/50 transition flex items-center gap-3 group"
              >
                <span>شروع رایگان</span>
                <ArrowRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition" />
              </button>

              <button
                onClick={onExploreCourses}
                className="px-8 py-4 rounded-2xl bg-indigo-900/60 hover:bg-indigo-900 border border-[#6366F1]/50 text-white font-bold text-base transition flex items-center gap-2"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>آشنایی با امکانات</span>
              </button>
            </div>

            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-[#6366F1]/30 max-w-lg">
              <div>
                <p className="text-2xl font-black text-white">+۱۵,۰۰۰</p>
                <p className="text-xs text-indigo-300">دانشجوی فعال</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">#C و AI</p>
                <p className="text-xs text-indigo-300">تکنولوژی‌های پیشرفته</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">۹۸٪</p>
                <p className="text-xs text-indigo-300">رضایت کاربران</p>
              </div>
            </div>
          </div>

          {/* Right Preview Dashboard Mockup */}
          <div className="lg:col-span-5">
            <div className="bg-indigo-950/80 border-2 border-[#6366F1]/50 rounded-3xl p-6 shadow-2xl shadow-[#6366F1]/20 space-y-6 relative backdrop-blur-xl">
              <div className="absolute -top-3 -right-3 px-3 py-1 bg-[#6366F1] text-white text-[11px] font-black rounded-xl shadow-lg">
                پیش‌نمایش زنده داشبورد
              </div>

              {/* User Profile Header in Mockup */}
              <div className="flex items-center justify-between pb-4 border-b border-[#6366F1]/30">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white font-black text-lg shadow-lg shadow-[#6366F1]/40">
                    {currentPersona.name?.[0] || 'ک'}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white">{currentPersona.name || 'کاربر گرامی'}</h4>
                    <p className="text-xs text-indigo-300">سطح: {currentPersona.level || 'پیشرفته'}</p>
                  </div>
                </div>
                <div className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                  استریک فعال 🔥
                </div>
              </div>

              {/* Active Course Card Preview */}
              <div className="bg-indigo-900/40 border border-[#6366F1]/40 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#F3F4F6] px-2.5 py-1 rounded-lg bg-[#6366F1]/30">
                    دوره پرچمدار
                  </span>
                  <span className="text-xs font-bold text-indigo-300">۶۵٪ پیشرفت</span>
                </div>
                <h5 className="text-base font-black text-white">برنامه‌نویسی پیشرفته با #C و دات‌نت</h5>
                
                {/* Progress bar */}
                <div className="w-full h-2.5 bg-indigo-950 rounded-full overflow-hidden">
                  <div className="h-full bg-[#F3F4F6] rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>

              {/* Quick AI Assistant Box */}
              <div className="bg-indigo-950/90 border border-[#6366F1]/40 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#F3F4F6]">
                  <Sparkles className="w-4 h-4 text-[#F3F4F6]" />
                  <span>دستیار هوش مصنوعی KODEVRA</span>
                </div>
                <p className="text-xs text-indigo-200 leading-relaxed">
                  «سلام! کد شما در متد LINQ بهینه‌تر شد. آماده‌ایم سراغ درس بعدی بریم؟»
                </p>
              </div>

              <div className="pt-2 flex justify-between items-center text-xs text-indigo-300">
                <span>مسیر یادگیری شخصی‌سازی شده</span>
                <span className="text-white font-bold flex items-center gap-1">
                  مشاهده جزئیات <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-2xl sm:text-4xl font-black text-white">چرا KODEVRA بهترین انتخاب شماست؟</h2>
          <p className="text-sm text-indigo-200 max-w-xl mx-auto">
            ترکیبی بی‌نظیر از آموزش تخصصی #C و سایر زبان‌ها، تست هوشمند و مربی هوش مصنوعی
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <Terminal className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">مسیر اختصاصی #C و دات‌نت</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              آموزش جامع و پروژه‌محور زبان سی‌شارپ از سطح مقدماتی تا معماری سازمانی و پلتفرم‌های ابری.
            </p>
          </div>

          <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">دستیار رفع باگ هوشمند</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              هر زمان در کدهای خود به خطا خوردید، مربی AI خطاهای شما را تحلیل کرده و راهکار بهینه را ارائه می‌دهد.
            </p>
          </div>

          <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">ورود سریع به بازار کار</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              ساخت پروژه‌های واقعی، گیت‌هاب فعال و رزومه‌ساز حرفه‌ای برای استخدام تضمینی در شرکت‌های برتر.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
