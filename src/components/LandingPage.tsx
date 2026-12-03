import React from 'react';
import { Sparkles, Brain, CheckCircle2, ArrowRight, BookOpen, MessageSquareCode, ShieldCheck, Star } from 'lucide-react';
import { Persona } from '../types';

interface LandingPageProps {
  onStartAssessment: () => void;
  onExploreCourses: () => void;
  currentPersona: Persona;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartAssessment, onExploreCourses, currentPersona = {} }) => {
  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] flex flex-col justify-between selection:bg-[#6366F1] selection:text-white">
      
      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-7 space-y-8 text-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 text-[#6366F1] text-xs font-bold animate-pulse">
            <Sparkles className="w-4 h-4" />
            <span>پلتفرم هوشمند آموزش برنامه‌نویسی با AI</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.2]">
            برنامه‌نویسی را با <span className="text-[#6366F1]">نقشه راه شخصی‌سازی‌شده</span> بیاموزید
          </h1>

          <p className="text-lg text-indigo-200/90 leading-relaxed max-w-2xl">
            kodevra.ai سردرگمی مبتدیان را از بین می‌برد. با آزمون هوشمند، دستیار رفع خطای فارسی در نیمه‌شب، و پروژه‌های واقعی، مسیر ورود به بازار کار را کوتاه کنید.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onStartAssessment}
              className="px-8 py-4 rounded-xl bg-[#6366F1] hover:bg-indigo-600 text-white font-extrabold text-base shadow-xl shadow-[#6366F1]/30 transition flex items-center justify-center gap-3 group"
            >
              <span>شروع تست تعیین سطح هوشمند</span>
              <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onExploreCourses}
              className="px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-[#6366F1]/40 text-indigo-100 font-bold text-base transition flex items-center justify-center gap-2"
            >
              <BookOpen className="w-5 h-5 text-[#6366F1]" />
              <span>مشاهده کاتالوگ دوره‌ها</span>
            </button>
          </div>

          {/* Social Proof */}
          <div className="pt-6 border-t border-indigo-950 flex flex-wrap items-center gap-6 text-sm text-indigo-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>مسیر مخصوص {currentPersona.name} ({currentPersona.goal})</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span>امتیاز ۴.۹ از ۵ توسط دانشجویان</span>
            </div>
          </div>
        </div>

        {/* Hero Visual Card / Tech Artwork */}
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#6366F1] to-indigo-800 opacity-30 blur-xl"></div>
          
          <div className="relative bg-[#1E1B4B]/90 border border-[#6366F1]/40 rounded-3xl p-6 shadow-2xl backdrop-blur-xl space-y-6">
            
            {/* Top Bar inside card */}
            <div className="flex items-center justify-between pb-4 border-b border-indigo-900/60">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              </div>
              <span className="text-xs font-mono text-indigo-400">kodevra-ai-debugger.js</span>
            </div>

            {/* Code Snippet Example */}
            <div className="bg-[#131135] p-4 rounded-xl border border-indigo-950 font-mono text-xs text-indigo-200 space-y-2 overflow-x-auto">
              <div className="text-indigo-400">// سوال سارا در ساعت ۲ بامداد درباره خطای کدهای پایتون</div>
              <div><span className="text-purple-400">def</span> <span className="text-blue-400">calculate_revenue</span>(price, count):</div>
              <div className="ps-4 text-emerald-300">return price * count <span className="text-rose-400"># خطا در نوع داده</span></div>
              <div className="text-rose-400 font-bold mt-2">TypeError: unsupported operand type(s) for *: 'str' and 'int'</div>
            </div>

            {/* AI Coach response */}
            <div className="bg-[#6366F1]/15 p-4 rounded-xl border border-[#6366F1]/40 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#6366F1]">
                <MessageSquareCode className="w-4 h-4" />
                <span>دستیار هوش مصنوعی kodevra</span>
              </div>
              <p className="text-xs text-indigo-100 leading-relaxed">
                سلام سارا! متغیر <code className="bg-indigo-950 px-1.5 py-0.5 rounded text-amber-300 font-mono">price</code> به صورت رشته (String) ورودی گرفته شده است. کافیست آن را به <code className="bg-indigo-950 px-1.5 py-0.5 rounded text-amber-300 font-mono">int(price)</code> تبدیل کنی:
              </p>
              <div className="bg-indigo-950 p-2.5 rounded font-mono text-[11px] text-emerald-300">
                return int(price) * count
              </div>
            </div>

            {/* Floating Persona Badge */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#6366F1] flex items-center justify-center font-bold text-white shadow-md">
                  {currentPersona.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{currentPersona.name}</h4>
                  <p className="text-xs text-indigo-300">{currentPersona.role} • {currentPersona.streak} روز استریک</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                فعال در پلتفرم
              </span>
            </div>

          </div>
        </div>

      </main>

      {/* Features Grid */}
      <section className="bg-[#131135] py-20 border-t border-indigo-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl font-extrabold text-white">چرا kodevra.ai بهترین انتخاب شماست؟</h2>
            <p className="text-indigo-300 text-sm">تلفیقی بی‌نظیر از یادگیری هوشمند، تمرین عملی و پشتیبانی ۲۴ ساعته.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-[#1E1B4B] p-8 rounded-2xl border border-[#6366F1]/30 space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/50 flex items-center justify-center text-[#6366F1]">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">نقشه راه پویا با AI</h3>
              <p className="text-sm text-indigo-200/80 leading-relaxed">
                نیازی نیست ساعت‌ها در یوتیوب یا گوگل سرگردان باشید. هوش مصنوعی مسیر دقیق بر اساس هدف شغلی شما می‌سازد.
              </p>
            </div>

            <div className="bg-[#1E1B4B] p-8 rounded-2xl border border-[#6366F1]/30 space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/50 flex items-center justify-center text-[#6366F1]">
                <MessageSquareCode className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">رفع خطای فارسی ۲۴/۷</h3>
              <p className="text-sm text-indigo-200/80 leading-relaxed">
                نیمه‌شب باگ خورده‌اید؟ دستیار هوشمند kodevra خطاها را به زبان ساده و به فارسی برای شما تشریح و اصلاح می‌کند.
              </p>
            </div>

            <div className="bg-[#1E1B4B] p-8 rounded-2xl border border-[#6366F1]/30 space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/50 flex items-center justify-center text-[#6366F1]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">پروژه‌های واقعی و رزومه‌ساز</h3>
              <p className="text-sm text-indigo-200/80 leading-relaxed">
                آموزش صرفاً تئوری نیست؛ با ساخت پروژه‌های واقعی و اتصال به گیت‌هاب، مستقیماً وارد بازار کار شوید.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
