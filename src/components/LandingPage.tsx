import React from 'react';
import { Sparkles, ArrowRight, Terminal, Cpu, Award, CheckCircle2, Layers, BookOpen, TrendingUp } from 'lucide-react';
import { UserProfile } from '../types';

interface LandingPageProps {
  currentUser?: UserProfile;
  onStartAssessment: () => void;
  onExploreCourses: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartAssessment, onExploreCourses }) => {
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 text-[#F3F4F6] text-xs font-bold">
            <Sparkles className="w-4 h-4 text-[#F3F4F6]" />
            <span>فناوری‌های پیشرفته یادگیری</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">امکانات هوشمند KODEVRA.AI</h2>
          <p className="text-sm text-indigo-200 max-w-xl mx-auto">
            مجموعه‌ای کامل از ابزارهای هوش مصنوعی و مربی‌گری تخصصی برای تسریع یادگیری برنامه‌نویسی
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">دستیار هوشمند متنی و صوتی</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              ارتباط مستقیم با مربی هوش مصنوعی ۲۴ ساعته برای پرسش و پاسخ تکنیکال، رفع ابهامات و توضیح کدهای پیچیده.
            </p>
          </div>

          <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">آزمون تعیین سطح</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              ارزیابی دقیق دانش فعلی شما در #C و سایر زبان‌ها برای طراحی دقیق‌ترین نقشه راه اختصاصی.
            </p>
          </div>

          <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">برنامه‌ریز شخصی</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              سیستم هوشمند زمان‌بندی روزانه بر اساس استریک‌ها، اهداف و وقت آزاد شما برای حفظ استمرار یادگیری.
            </p>
          </div>

          <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <Terminal className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">بررسی کد (Code Review)</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              تحلیل آنی کدهای شما توسط هوش مصنوعی جهت تشخیص باگ‌ها، بهبود عملکرد و رعایت استانداردهای تمیزنویسی.
            </p>
          </div>

          <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">تمرین‌های هوشمند</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              چالش‌های کدنویسی پویا که با توجه به میزان پیشرفت شما سخت‌تر شده و نقاط ضعف‌تان را پوشش می‌دهند.
            </p>
          </div>

          <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-[#6366F1] transition shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center text-[#F3F4F6]">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">پروژه‌های واقعی</h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              ساخت اپلیکیشن‌های کاربردی و آماده برای رزومه، از وب‌سرویس‌های دات‌نت تا سیستم‌های ابری پیشرفته.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Programming Languages, Dashboard Preview, Plans, Testimonials & FAQ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 pt-8">
        {/* Languages Showcase */}
        <div className="space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 text-[#F3F4F6] text-xs font-bold">
              <Terminal className="w-4 h-4 text-[#F3F4F6]" />
              <span>پوشش جامع تکنولوژی‌ها</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">زبان‌های برنامه‌نویسی و مسیرهای تخصصی</h2>
            <p className="text-sm text-indigo-200 max-w-xl mx-auto">
              از سی‌شارپ و دات‌نت تا جاوااسکریپت و پایتون؛ همه در یک پلتفرم هوشمند
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-indigo-950/70 border-2 border-[#6366F1] rounded-3xl p-6 space-y-4 shadow-xl relative">
              <div className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-[#6366F1] text-white text-[10px] font-bold">
                ویژه / پرطرفدار
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/30 border border-[#6366F1] flex items-center justify-center text-white font-black text-lg">
                #C
              </div>
              <h3 className="text-lg font-black text-white">سی‌شارپ و دات‌نت</h3>
              <p className="text-xs text-indigo-200 leading-relaxed">
                توسعه وب‌سرویس‌های ASP.NET Core، برنامه‌های دسکتاپ و بازی‌های مدرن با استانداردهای جهانی.
              </p>
              <div className="pt-2 text-xs text-[#F3F4F6] font-bold flex items-center gap-1">
                <span>۴۸ درس تخصصی</span> • <span>پروژه محور</span>
              </div>
            </div>

            <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 space-y-4 hover:border-[#6366F1] transition shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-indigo-900 border border-[#6366F1]/40 flex items-center justify-center text-amber-300 font-black text-lg">
                JS
              </div>
              <h3 className="text-lg font-black text-white">جاوااسکریپت و ری‌اکت</h3>
              <p className="text-xs text-indigo-200 leading-relaxed">
                تسلط بر فرانت‌اند مدرن، Node.js و ساخت اپلیکیشن‌های وب پویا و سریع.
              </p>
              <div className="pt-2 text-xs text-indigo-300 font-bold flex items-center gap-1">
                <span>۵۴ درس تخصصی</span> • <span>پروژه محور</span>
              </div>
            </div>

            <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 space-y-4 hover:border-[#6366F1] transition shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-indigo-900 border border-[#6366F1]/40 flex items-center justify-center text-blue-300 font-black text-lg">
                PY
              </div>
              <h3 className="text-lg font-black text-white">پایتون و هوش مصنوعی</h3>
              <p className="text-xs text-indigo-200 leading-relaxed">
                یادگیری علم داده، اسکریپت‌نویسی پیشرفته و ساخت مدل‌های هوش مصنوعی و یادگیری ماشین.
              </p>
              <div className="pt-2 text-xs text-indigo-300 font-bold flex items-center gap-1">
                <span>۴۰ درس تخصصی</span> • <span>پروژه محور</span>
              </div>
            </div>

            <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 space-y-4 hover:border-[#6366F1] transition shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-indigo-900 border border-[#6366F1]/40 flex items-center justify-center text-emerald-300 font-black text-lg">
                DB
              </div>
              <h3 className="text-lg font-black text-white">پایگاه داده و معماری</h3>
              <p className="text-xs text-indigo-200 leading-relaxed">
                طراحی دیتابیس‌های SQL و NoSQL، بهینه‌سازی کوئری‌ها و معماری میکروسرویس.
              </p>
              <div className="pt-2 text-xs text-indigo-300 font-bold flex items-center gap-1">
                <span>۳۰ درس تخصصی</span> • <span>پروژه محور</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Preview Showcase */}
        <div className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-indigo-950 border border-[#6366F1]/50 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#6366F1]/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 text-[#F3F4F6] text-xs font-bold">
                <Sparkles className="w-4 h-4 text-[#F3F4F6]" />
                <span>نمونه داشبورد شخصی یادگیرنده</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">کنترل کامل بر پیشرفت روزانه و استریک یادگیری</h3>
              <p className="text-sm text-indigo-200 leading-relaxed">
                در داشبورد اختصاصی خودتان، دوره‌های فعال، چک‌لیست درس‌ها، وضعیت استریک روزانه و بازخورد هوش مصنوعی را در یک صفحه مدرن و سریع مدیریت کنید.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs text-indigo-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>نمایش درصد پیشرفت لحظه‌ای در هر درس و سرفصل</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-indigo-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>دسترسی مستقیم به دستیار صوتی و متنی رفع اشکال کد</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-indigo-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>گزارش استریک و استمرار یادگیری برای ایجاد انگیزه مداوم</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-indigo-950/90 border border-[#6366F1]/40 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#6366F1]/30 pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  <span>داشبورد فعال (کاربر نمونه)</span>
                </div>
                <span className="text-[11px] text-indigo-300">استریک: ۵ روز متوالی 🔥</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-indigo-900/60 p-3.5 rounded-xl border border-[#6366F1]/30 space-y-1">
                  <div className="text-[11px] text-indigo-300">دوره‌های تکمیل‌شده</div>
                  <div className="text-lg font-black text-white">۴ از ۶</div>
                </div>
                <div className="bg-indigo-900/60 p-3.5 rounded-xl border border-[#6366F1]/30 space-y-1">
                  <div className="text-[11px] text-indigo-300">امتیاز مهارت هوش مصنوعی</div>
                  <div className="text-lg font-black text-[#F3F4F6]">۸۴۰ XP</div>
                </div>
              </div>
              <div className="bg-indigo-900/40 p-4 rounded-xl border border-[#6366F1]/30 space-y-2">
                <div className="flex justify-between text-xs font-bold text-white">
                  <span>پیشرفت دوره تخصصی #C پیشرفته</span>
                  <span>۷۰٪</span>
                </div>
                <div className="w-full h-2 bg-indigo-950 rounded-full overflow-hidden">
                  <div className="h-full bg-[#6366F1] w-7/12 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 text-[#F3F4F6] text-xs font-bold">
              <Award className="w-4 h-4 text-[#F3F4F6]" />
              <span>داستان موفقیت دانشجویان</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">نظرات برنامه‌نویسانی که با KODEVRA رشد کردند</h2>
            <p className="text-sm text-indigo-200 max-w-xl mx-auto">
              ببینید چطور مسیر شخصی‌سازی‌شده هوش مصنوعی به بچه‌ها کمک کرد تا وارد بازار کار شوند
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
              <p className="text-xs text-indigo-200 leading-relaxed italic">
                «من همیشه در یادگیری سی‌شارپ و مفهوم LINQ گیر می‌کردم. دستیار هوش مصنوعی KODEVRA کدهای من رو خط به خط بررسی کرد و با مثال‌های ساده متوجه شدم.»
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#6366F1]/30">
                <div className="w-10 h-10 rounded-full bg-[#6366F1] flex items-center justify-center text-white font-bold text-sm">
                  ع
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">علی‌رضا کریمی</h4>
                  <p className="text-[10px] text-indigo-300">توسعه‌دهنده دات‌نت</p>
                </div>
              </div>
            </div>

            <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
              <p className="text-xs text-indigo-200 leading-relaxed italic">
                «چون شاغل هستم وقت کمی داشتم. برنامه‌ریز هوشمند سایت دقیقاً بر اساس ساعات آزادم در شبانه‌روز درس‌ها رو چید و تونستم استریک ۱۲ روزه بسازم.»
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#6366F1]/30">
                <div className="w-10 h-10 rounded-full bg-indigo-700 flex items-center justify-center text-white font-bold text-sm">
                  س
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">سارا احمدی</h4>
                  <p className="text-[10px] text-indigo-300">دانشجو و کارآموز نرم‌افزار</p>
                </div>
              </div>
            </div>

            <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-3xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
              <p className="text-xs text-indigo-200 leading-relaxed italic">
                «آزمون تعیین سطحش دقیقاً نقاط ضعفم رو در الگوریتم‌ها تشخیص داد. الان با پلن حرفه‌ای هم به چالش‌های پیشرفته دسترسی دارم و هم کدریویو آنی.»
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#6366F1]/30">
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-sm">
                  م
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">محمد رضایی</h4>
                  <p className="text-[10px] text-indigo-300">موسس استارتاپ فنی</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-8 max-w-4xl mx-auto">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 text-[#F3F4F6] text-xs font-bold">
              <Sparkles className="w-4 h-4 text-[#F3F4F6]" />
              <span>پاسخ به پرسش‌های متداول</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">سوالات پرتکرار کاربران</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-2xl p-6 space-y-2 shadow-lg">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6366F1]"></span>
                آیا برای شروع یادگیری برنامه‌نویسی به دانش قبلی نیاز دارم؟
              </h4>
              <p className="text-xs text-indigo-200 leading-relaxed pr-4">
                خیر! آزمون تعیین سطح هوشمند KODEVRA از صفر تا مباحث پیشرفته را برای شما پوشش می‌دهد و نقشه راه متناسب با سطح شما را می‌سازد.
              </p>
            </div>

            <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-2xl p-6 space-y-2 shadow-lg">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6366F1]"></span>
                دستیار هوش مصنوعی چگونه به رفع باگ کد من کمک می‌کند؟
              </h4>
              <p className="text-xs text-indigo-200 leading-relaxed pr-4">
                شما می‌توانید کد خود را در بخش پلیر درس یا چت‌بات وارد کنید. هوش مصنوعی خطاهای منطقی و نحوی را شناسایی کرده و راهکار بهینه‌سازی را به زبان ساده فارسی توضیح می‌دهد.
              </p>
            </div>

            <div className="bg-indigo-950/60 border border-[#6366F1]/40 rounded-2xl p-6 space-y-2 shadow-lg">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6366F1]"></span>
                آیا پس از اتمام دوره‌ها مدرک یا پروژه دریافت می‌کنم؟
              </h4>
              <p className="text-xs text-indigo-200 leading-relaxed pr-4">
                بله، تمام دوره‌ها شامل پروژه‌های عملی واقعی هستند که می‌توانید آن‌ها را به رزومه کاری یا گیت‌هاب خود اضافه کنید.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
