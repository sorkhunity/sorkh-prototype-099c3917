import React from 'react';
import { Sparkles, ArrowRight, Terminal, Cpu, Award, CheckCircle2, Layers, BookOpen, TrendingUp } from 'lucide-react';
import { Persona } from '../types';

interface LandingPageProps {
  currentPersona: Persona;
  onStartAssessment: () => void;
  onExploreCourses: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ currentPersona, onStartAssessment, onExploreCourses }) => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 lg:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-start">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 text-[#F3F4F6] text-xs font-bold shadow-inner">
              <Sparkles className="w-4 h-4 text-[#F3F4F6]" />
              <span>پلتفرم هوشمند آموزش برنامه‌نویسی KODEVRA.AI</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
                «برنامه‌نویسی رو با مسیر خودت <span className="text-[#6366F1] underline decoration-[#6366F1]/50 underline-offset-8">یاد بگیر!</span>»
              </h1>
              <p className="text-base sm:text-lg text-indigo-200 leading-relaxed max-w-2xl">
                «KODEVRA سطح تو رو می‌شناسه، مسیر یادگیری اختصاصی می‌سازه و با هوش مصنوعی تا ساخت اولین پروژه واقعی همراهته.»
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onStartAssessment}
                className="px-8 py-4 rounded-2xl bg-[#6366F1] hover:bg-indigo-600 text-white font-black text-base shadow-xl shadow-[#6366F1]/40 hover:scale-105 transition flex items-center gap-3"
              >
                <span>شروع رایگان و تعیین سطح</span>
                <ArrowRight className="w-5 h-5 rotate-180" />
              </button>
              <button
                onClick={onExploreCourses}
                className="px-8 py-4 rounded-2xl bg-indigo-950/80 hover:bg-indigo-900 border border-[#6366F1]/40 text-white font-bold text-base transition flex items-center gap-2"
              >
                <span>آشنایی با امکانات</span>
              </button>
            </div>

            <div className="flex items-center gap-6 pt-4 text-xs text-indigo-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>پشتیبانی از #C و دات‌نت</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>دستیار هوش مصنوعی ۲۴ ساعته</span>
              </div>
            </div>
          </div>

          {/* Hero Preview Card */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#6366F1] to-purple-500 opacity-30 blur-xl"></div>
            <div className="relative bg-indigo-950/80 border border-[#6366F1]/50 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-[#6366F1]/30 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white font-black">
                    K
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">داشبورد شخصی‌سازی شده</h3>
                    <p className="text-[11px] text-indigo-300">مسیر پیشرفت مهندسی نرم‌افزار</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold">
                  فعال
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-xs text-indigo-300">
                  <span>پیشرفت دوره #C پیشرفته</span>
                  <span className="text-white font-bold">۷۵٪</span>
                </div>
                <div className="w-full h-2.5 bg-indigo-900 rounded-full overflow-hidden">
                  <div className="h-full bg-[#6366F1] w-3/4 rounded-full"></div>
                </div>
              </div>

              <div className="bg-indigo-900/50 border border-[#6366F1]/30 rounded-2xl p-4 space-y-2">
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

      {/* How it Works / 4-Step Interactive Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 text-[#F3F4F6] text-xs font-bold">
            <Layers className="w-4 h-4 text-[#F3F4F6]" />
            <span>مسیر گام‌به‌گام یادگیری</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">چطور کار می‌کند؟</h2>
          <p className="text-sm text-indigo-200 max-w-xl mx-auto">
            چهار گام ساده و علمی برای تبدیل شدن به یک برنامه‌نویس حرفه‌ای با پشتیبانی هوش مصنوعی
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Step 01 */}
          <div className="bg-indigo-950/70 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl relative group">
            <div className="absolute top-6 left-6 text-3xl font-black text-[#6366F1]/30 group-hover:text-[#6366F1] transition">
              01
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">تعیین سطح</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              شناخت مهارت‌ها و نقاط ضعف
            </p>
          </div>

          {/* Step 02 */}
          <div className="bg-indigo-950/70 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl relative group">
            <div className="absolute top-6 left-6 text-3xl font-black text-[#6366F1]/30 group-hover:text-[#6366F1] transition">
              02
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">مسیر اختصاصی</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              ساخت برنامه متناسب با هدف تو
            </p>
          </div>

          {/* Step 03 */}
          <div className="bg-indigo-950/70 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl relative group">
            <div className="absolute top-6 left-6 text-3xl font-black text-[#6366F1]/30 group-hover:text-[#6366F1] transition">
              03
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <Terminal className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">یادگیری عملی</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              آموزش، تمرین و بررسی کد
            </p>
          </div>

          {/* Step 04 */}
          <div className="bg-indigo-950/70 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl relative group">
            <div className="absolute top-6 left-6 text-3xl font-black text-[#6366F1]/30 group-hover:text-[#6366F1] transition">
              04
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">پیشرفت واقعی</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              ساخت پروژه و سنجش مهارت
            </p>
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
