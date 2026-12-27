import React, { useState } from 'react';
import { 
  Sparkles, BookOpen, Clock, Award, Bot, ArrowRight, CheckCircle2, 
  Play, TrendingUp, Zap, Calendar, MessageSquare, Terminal, ChevronLeft,
  Flame, Target, Star
} from 'lucide-react';
import { Course, UserProfile } from '../types';

interface DashboardProps {
  user: UserProfile;
  courses: Course[];
  onOpenCourse: (courseId: string) => void;
  onOpenAiChat: () => void;
  onOpenAssessment: () => void;
  onOpenPlayground?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user = {}, courses = [], onOpenCourse, onOpenAiChat, onOpenAssessment }) => {
  const [selectedTab, setSelectedTab] = useState<'all' | 'today'>('today');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Find active course or default to first course
  const activeCourse = courses.find(c => c.id === user.activeCourseId) || courses[0] || {
    id: 'course-1',
    title: 'برنامه‌نویسی پیشرفته با #C و دات‌نت کور',
    category: 'csharp',
    level: 'متوسط',
    description: 'تسلط کامل بر سی‌شارپ، شی‌گرایی و ساخت وب‌سرویس‌های قدرتمند.',
    coverImage: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    totalLessons: 24,
    completedLessons: 16,
    duration: '۴۲ ساعت',
    instructor: 'مهندس سالاری',
  };

  const handleAskAi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    setAiResponse(null);
    setTimeout(() => {
      setAiResponse(`پاسخ معلم هوشمند برای «${aiPrompt}»: برای تسلط بر این مبحث، پیشنهاد می‌شود تمرین‌های متدولوژی async/await در #C را تمرین کرده و مستندات رسمی دات‌نت را مطالعه کنید.`);
      setIsAiLoading(false);
      setAiPrompt('');
    }, 1200);
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] pb-16 pt-6 px-4 md:px-8 max-w-7xl mx-auto space-y-8" dir="rtl">
      
      {/* 1. بخش خوشامدگویی (Welcome) */}
      <div className="relative overflow-hidden rounded-3xl bg-[#6366F1]/10 border border-[#6366F1]/30 p-6 md:p-8 shadow-2xl backdrop-blur-md">
        <div className="absolute top-0 end-0 w-96 h-96 bg-[#6366F1]/15 rounded-full blur-3xl pointer-events-none -mt-20 -me-20"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 text-xs font-bold text-[#F3F4F6]">
              <Sparkles className="w-3.5 h-3.5 text-[#F3F4F6]" />
              <span>خوش آمدید، {user.name} عزیز</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight">
              سلام {user.name.split(' ')[0]}، آماده‌ای ادامه بدیم؟
            </h1>
            <p className="text-sm text-[#F3F4F6]/80 max-w-xl leading-relaxed">
              مسیر یادگیری شما روی «{user.roleTitle || 'برنامه‌نویسی پیشرفته'}» تنظیم شده است. امروز ۵ روز متوالی مطالعه داشتید!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#6366F1]/20 border border-[#6366F1]/40">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white shadow-lg">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-[#F3F4F6]/70 block font-medium">زنجیره مطالعه</span>
                <span className="text-base font-black text-white">{user.streakDays || 5} روز مداوم</span>
              </div>
            </div>

            <button
              onClick={onOpenAssessment}
              className="px-5 py-3.5 rounded-2xl bg-[#F3F4F6] text-[#1E1B4B] hover:bg-white font-bold text-sm shadow-xl transition flex items-center gap-2"
            >
              <Target className="w-4 h-4 text-[#6366F1]" />
              <span>تست تعیین سطح مجدد</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Column (2 cols) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* 2. برنامه امروز (Today's Schedule) */}
          <section className="bg-[#6366F1]/10 border border-[#6366F1]/30 rounded-3xl p-6 md:p-7 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white shadow-lg">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-white">برنامه امروز</h2>
                  <p className="text-xs text-[#F3F4F6]/70">درس‌ها و تمرین‌های تعیین‌شده برای امروز</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 text-xs font-bold text-[#F3F4F6]">
                ۳ آیتم باقی‌مانده
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#1E1B4B]/80 border border-[#6366F1]/30 hover:border-[#6366F1] transition flex items-center justify-between gap-4 group">
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-[#6366F1] transition">مبانی ناهمگام‌سازی در #C (Async/Await)</h4>
                    <p className="text-xs text-[#F3F4F6]/60">۳۵ دقیقه • ویدیو آموزشی و کوئیز</p>
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">تکمیل شده</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#1E1B4B]/80 border border-[#6366F1]/40 hover:border-[#6366F1] transition flex items-center justify-between gap-4 group shadow-md">
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#6366F1]/20 text-[#6366F1] border border-[#6366F1]/40 flex items-center justify-center">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-[#6366F1] transition">ساخت وب‌سرویس RESTful با ASP.NET Core</h4>
                    <p className="text-xs text-[#F3F4F6]/70">۴۵ دقیقه • پروژه عملی</p>
                  </div>
                </div>
                <button 
                  onClick={() => onOpenCourse?.(activeCourse.id)}
                  className="px-4 py-2 rounded-xl bg-[#6366F1] hover:bg-indigo-600 text-white font-bold text-xs shadow-lg transition flex items-center gap-1.5"
                >
                  <span>شروع درس</span>
                  <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-[#1E1B4B]/80 border border-[#6366F1]/30 hover:border-[#6366F1] transition flex items-center justify-between gap-4 group">
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-[#6366F1] transition">تمرین کدنویسی: مدیریت خطاها در LINQ</h4>
                    <p className="text-xs text-[#F3F4F6]/60">۲۰ دقیقه • تمرین تعاملی</p>
                  </div>
                </div>
                <button 
                  onClick={() => onOpenCourse?.(activeCourse.id)}
                  className="px-4 py-2 rounded-xl bg-[#F3F4F6]/10 hover:bg-[#F3F4F6]/20 text-white font-bold text-xs transition"
                >
                  تمرین
                </button>
              </div>
            </div>
          </section>

          {/* 3. ادامه یادگیری (Continue Learning) */}
          <section className="bg-[#6366F1]/10 border border-[#6366F1]/30 rounded-3xl p-6 md:p-7 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white shadow-lg">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-white">ادامه یادگیری</h2>
                  <p className="text-xs text-[#F3F4F6]/70">آخرین دوره فعال شما در kodevra.ai</p>
                </div>
              </div>
              <button 
                onClick={() => onOpenCourse?.(activeCourse.id)}
                className="text-xs font-bold text-[#F3F4F6] hover:underline flex items-center gap-1"
              >
                <span>مشاهده همه دوره‌ها</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center bg-[#1E1B4B]/80 border border-[#6366F1]/40 rounded-2xl p-5 shadow-lg">
              <div className="relative rounded-2xl overflow-hidden aspect-video md:aspect-auto md:h-36">
                <img 
                  src={activeCourse.coverImage} 
                  alt={activeCourse.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                  <span className="text-[11px] font-bold text-white bg-[#6366F1]/80 px-2.5 py-1 rounded-lg backdrop-blur-md">
                    {activeCourse.instructor}
                  </span>
                </div>
              </div>

              <div className="md:col-span-2 space-y-3">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-[#6366F1] bg-[#6366F1]/20 px-2.5 py-0.5 rounded-md">
                    {activeCourse.level}
                  </span>
                  <h3 className="text-base font-black text-white">{activeCourse.title}</h3>
                  <p className="text-xs text-[#F3F4F6]/70 line-clamp-2">{activeCourse.description}</p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-[#F3F4F6]/80 font-medium">
                    <span>پیشرفت دوره: {Math.round((activeCourse.completedLessons / activeCourse.totalLessons) * 100)}٪</span>
                    <span>{activeCourse.completedLessons} از {activeCourse.totalLessons} درس</span>
                  </div>
                  <div className="w-full h-2.5 bg-indigo-950 rounded-full overflow-hidden border border-[#6366F1]/30">
                    <div 
                      className="h-full bg-[#6366F1] rounded-full transition-all duration-500"
                      style={{ width: `${(activeCourse.completedLessons / activeCourse.totalLessons) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-[#F3F4F6]/60 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>زمان کل: {activeCourse.duration}</span>
                  </span>
                  <button
                    onClick={() => onOpenCourse?.(activeCourse.id)}
                    className="px-5 py-2.5 rounded-xl bg-[#6366F1] hover:bg-indigo-600 text-white font-bold text-xs shadow-lg transition flex items-center gap-2"
                  >
                    <span>ادامه یادگیری</span>
                    <ArrowRight className="w-4 h-4 rotate-180" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* برنامه‌ی تطبیقی (Adaptive Learning Schedule) */}
          <section className="bg-[#6366F1]/15 border-2 border-[#6366F1]/50 rounded-3xl p-6 md:p-7 shadow-2xl space-y-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-[#6366F1]/20 rounded-full blur-2xl pointer-events-none"></div>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#6366F1] to-indigo-500 flex items-center justify-center text-white shadow-xl">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-black text-white">برنامه‌ی تطبیقی</h2>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">هوشمند AI</span>
                  </div>
                  <p className="text-xs text-[#F3F4F6]/80 mt-0.5">اگر کاربر چند روز عقب افتاد، برنامه‌ی یادگیری با توجه به زمان جدیدش تنظیم بشه.</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-[#1E1B4B] p-2 rounded-2xl border border-[#6366F1]/40">
                <span className="text-xs text-[#F3F4F6]/70 px-2 font-medium">روزهای عقب‌افتادگی:</span>
                <select 
                  className="bg-indigo-950 text-white text-xs font-bold px-3 py-2 rounded-xl border border-[#6366F1]/50 focus:outline-none"
                  defaultValue="3"
                >
                  <option value="1">۱ روز</option>
                  <option value="3">۳ روز (وضعیت فعلی)</option>
                  <option value="5">۵ روز</option>
                  <option value="7">۷ روز کامل</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#1E1B4B]/90 p-5 rounded-2xl border border-[#6366F1]/40 shadow-inner">
              <div className="space-y-1 p-3 rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/30">
                <span className="text-[11px] font-bold text-indigo-300">سرعت جدید پیشنهادی</span>
                <p className="text-sm font-black text-white">+۲۰ دقیقه مطالعه روزانه (جبرانی)</p>
              </div>
              <div className="space-y-1 p-3 rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/30">
                <span className="text-[11px] font-bold text-indigo-300">سررسید تنظیم‌شده جدید</span>
                <p className="text-sm font-black text-white">۳ روز تمدید مهلت پایانی دوره</p>
              </div>
              <div className="space-y-1 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <span className="text-[11px] font-bold text-emerald-300">وضعیت همگام‌سازی</span>
                <p className="text-sm font-black text-emerald-400">به‌روز و بهینه‌سازی شده</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-[#F3F4F6]/70">هوش مصنوعی کدورا تقویم شما را بازطراحی کرد تا بدون استرس به هدف برسید.</p>
              <button 
                onClick={() => alert('برنامه‌ی تطبیقی شما با موفقیت به‌روزرسانی شد و ساعات مطالعه جدید اعمال گشت.')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold text-xs shadow-lg shadow-[#6366F1]/40 transition flex items-center gap-2"
              >
                <span>اعمال بازتنظیم هوشمند</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
            </div>
          </section>

          {/* 5. مهارت‌ها (Skills) */}
          <section className="bg-[#6366F1]/10 border border-[#6366F1]/30 rounded-3xl p-6 md:p-7 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white shadow-lg">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-white">نقشه‌ی مهارت‌ها</h2>
                  <p className="text-xs text-[#F3F4F6]/70">نمایش بصری مهارت‌هایی که کاربر یاد گرفته و مباحثی که هنوز نیاز به تمرین دارن.</p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#F3F4F6]">۶ مهارت تایید شده</span>
            </div>

            {/* Visual Skill Map Tree & Practice Items */}
            <div className="p-4 rounded-2xl bg-[#1E1B4B]/90 border border-[#6366F1]/40 space-y-4">
              <div className="flex items-center justify-between text-xs text-[#F3F4F6]/80 font-bold border-b border-[#6366F1]/30 pb-3">
                <span>دسته‌بندی مهارت</span>
                <span>وضعیت تسلط و بازبینی</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/30">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    <span className="text-sm font-bold text-white">اصول برنامه‌نویسی شیءگرا (#C)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-1 rounded-lg">مسلط (۹۵٪)</span>
                    <span className="text-xs text-[#F3F4F6]/70">تکمیل شده</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/30">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    <span className="text-sm font-bold text-white">طراحی Web API و RESTful</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-1 rounded-lg">مسلط (۸۸٪)</span>
                    <span className="text-xs text-[#F3F4F6]/70">تکمیل شده</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                    <span className="text-sm font-bold text-white">مدیریت تراکنش‌ها و Entity Framework</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-lg">نیاز به تمرین بیشتر (۶۲٪)</span>
                    <button onClick={onOpenAiChat} className="text-xs bg-[#6366F1] hover:bg-[#6366F1]/90 text-white px-3 py-1 rounded-lg transition font-bold shadow">شروع تمرین مبحث ضعیف</button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                    <span className="text-sm font-bold text-white">الگوهای طراحی (Design Patterns)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-lg">نیازمند بازبینی (۵۴٪)</span>
                    <button onClick={onOpenAiChat} className="text-xs bg-[#6366F1] hover:bg-[#6366F1]/90 text-white px-3 py-1 rounded-lg transition font-bold shadow">شروع تمرین مبحث ضعیف</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: 'زبان برنامه‌نویسی #C', level: 'پیشرفته (۹۲٪)', icon: '💻' },
                { name: 'ASP.NET Core API', level: 'متوسط (۸۵٪)', icon: '⚙️' },
                { name: 'پایگاه داده SQL Server', level: 'پیشرفته (۹۰٪)', icon: '🗄️' },
              ].map((skill, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#1E1B4B]/80 border border-[#6366F1]/30 hover:border-[#6366F1] transition space-y-3 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{skill.icon}</span>
                    <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-md">تایید شده</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white">{skill.name}</h4>
                    <p className="text-xs text-[#F3F4F6]/70 mt-0.5">{skill.level}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Sidebar Column (1 col) */}
        <div className="space-y-8">
          
          {/* 4. پیشرفت (Progress) */}
          <section className="bg-[#6366F1]/10 border border-[#6366F1]/30 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white shadow-lg">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white">پیشرفت کلی</h2>
                <p className="text-xs text-[#F3F4F6]/70">درصد تسلط و ساعات مطالعه</p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center py-4 bg-[#1E1B4B]/60 border border-[#6366F1]/30 rounded-2xl p-6 space-y-3">
              <div className="relative w-28 h-28 flex items-center justify-center rounded-full bg-[#6366F1]/20 border-4 border-[#6366F1] shadow-xl">
                <span className="text-3xl font-black text-white">{user.progressPercent || 68}٪</span>
              </div>
              <span className="text-xs font-bold text-[#F3F4F6]">سطح تسلط کل در دوره جاری</span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#1E1B4B]/80 border border-[#6366F1]/30">
                <span className="text-xs text-[#F3F4F6]/80 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#6366F1]" />
                  <span>ساعات مطالعه این هفته</span>
                </span>
                <span className="text-sm font-black text-white">۱۸.۵ ساعت</span>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#1E1B4B]/80 border border-[#6366F1]/30">
                <span className="text-xs text-[#F3F4F6]/80 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>تمرین‌های حل‌شده</span>
                </span>
                <span className="text-sm font-black text-white">۴۲ از ۵۰</span>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#1E1B4B]/80 border border-[#6366F1]/30">
                <span className="text-xs text-[#F3F4F6]/80 flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-400" />
                  <span>امتیاز کل (XP)</span>
                </span>
                <span className="text-sm font-black text-white">۲,۴۵۰ XP</span>
              </div>
            </div>
          </section>

          {/* 6. دستیار AI (AI Assistant Quick Box) */}
          <section className="bg-[#6366F1]/10 border border-[#6366F1]/30 rounded-3xl p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white shadow-lg animate-pulse">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-white">دستیار هوشمند AI</h2>
                  <p className="text-xs text-[#F3F4F6]/70">معلم خصوصی اختصاصی شما</p>
                </div>
              </div>
              <button 
                onClick={onOpenAiChat}
                className="text-xs font-bold text-[#F3F4F6] hover:underline"
              >
                چت کامل
              </button>
            </div>

            <p className="text-xs text-[#F3F4F6]/80 leading-relaxed">
              سوالی درباره کدهای #C یا معماری نرم‌افزار دارید؟ همین‌جا از معلم هوشمند بپرسید یا وارد چت اختصاصی شوید.
            </p>

            <form onSubmit={handleAskAi} className="space-y-3">
              <div className="relative">
                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="مثلاً: تفاوت Task و Thread در C# چیست؟"
                  className="w-full bg-[#1E1B4B] border border-[#6366F1]/50 rounded-2xl px-4 py-3 text-xs text-white placeholder-indigo-300 focus:outline-none focus:border-[#6366F1] shadow-inner"
                />
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={onOpenAiChat}
                  className="px-3 py-2 rounded-xl bg-[#6366F1]/20 hover:bg-[#6366F1]/30 text-white font-bold text-xs transition flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>پنل کامل چت AI</span>
                </button>

                <button
                  type="submit"
                  disabled={isAiLoading || !aiPrompt.trim()}
                  className="px-4 py-2 rounded-xl bg-[#6366F1] hover:bg-indigo-600 disabled:opacity-50 text-white font-bold text-xs shadow-md transition flex items-center gap-1.5"
                >
                  {isAiLoading ? (
                    <span>در حال تفکر...</span>
                  ) : (
                    <>
                      <span>پرسش از هوش مصنوعی</span>
                      <Sparkles className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {aiResponse && (
              <div className="p-3.5 rounded-2xl bg-[#1E1B4B] border border-[#6366F1] text-xs text-indigo-100 leading-relaxed space-y-1 animate-fade-in">
                <div className="font-bold text-[#6366F1] flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5" />
                  <span>پاسخ معلم هوشمند:</span>
                </div>
                <p>{aiResponse}</p>
              </div>
            )}
          </section>

          {/* 7. پیشنهاد هوشمند (Smart Recommendation) */}
          <section className="bg-[#6366F1]/10 border border-[#6366F1]/30 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-lg">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white">پیشنهاد هوشمند</h2>
                <p className="text-xs text-[#F3F4F6]/70">قدم بعدی متناسب با وضعیت شما</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#1E1B4B]/80 border border-amber-500/40 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 text-[11px] font-bold">
                <Sparkles className="w-3 h-3" />
                <span>توصیه اختصاصی AI</span>
              </div>
              <h4 className="text-sm font-black text-white">مرور و ساخت پروژه وب‌سرویس پزشکی</h4>
              <p className="text-xs text-[#F3F4F6]/70 leading-relaxed">
                بر اساس سرعت یادگیری شما در مباحث C# و دات‌نت، وقت آن است که یک پروژه واقعی API طراحی کنید.
              </p>
              <button
                onClick={() => onOpenCourse?.(activeCourse.id)}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs shadow-lg transition flex items-center justify-center gap-2"
              >
                <span>شروع پروژه پیشنهادی</span>
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              </button>
            </div>
          </section>

        </div>

      </div>

    </div>
  );
};
