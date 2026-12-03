import React, { useState } from 'react';
import { 
  Flame, Award, BookOpen, CheckCircle2, Clock, ArrowRight, 
  Sparkles, Play, ShieldCheck, ChevronRight, BarChart3, Code2, Terminal
} from 'lucide-react';
import { Persona, Course } from '../types';

interface DashboardProps {
  currentPersona: Persona;
  courses: Course[];
  onStartLesson: (courseId: string) => void;
  onOpenAssessment: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ currentPersona = {}, courses = [], onStartLesson, onOpenAssessment }) => {
  const activeCourse = courses.find(c => c.id === currentPersona.activeCourseId) || courses[0];
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({
    '1': true,
    '2': true,
    '3': currentPersona.id === 'sara'
  });

  const toggleChecklist = (id: string) => {
    setCompletedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      
      {/* Welcome & Persona Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#6366F1]/30 via-[#1E1B4B] to-indigo-950 border border-[#6366F1]/40 p-6 md:p-8 shadow-2xl">
        <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-[#6366F1]/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img 
              src={currentPersona.avatar} 
              alt={currentPersona.name} 
              className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover border-2 border-[#6366F1] shadow-lg shadow-[#6366F1]/40"
            />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-[#6366F1]/30 text-indigo-200 border border-[#6366F1]/50">
                  {currentPersona.roleTitle}
                </span>
                <span className="text-xs text-indigo-300">هدف: {currentPersona.goal}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white">
                سلام، {currentPersona.name}! خوش برگشتی 🚀
              </h1>
              <p className="text-sm text-indigo-200 mt-1">
                دردسر شما: «{currentPersona.painPoint}» — هوش مصنوعی kodevra اینجا پشتیبان شماست.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-indigo-950/80 border border-[#6366F1]/40 p-4 rounded-2xl backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Flame className="w-7 h-7 fill-amber-400 animate-pulse" />
              </div>
              <div>
                <span className="text-xs text-indigo-300 block">استریک روزانه</span>
                <span className="text-xl font-black text-white">{currentPersona.streakDays} روز متوالی</span>
              </div>
            </div>
            <div className="h-10 w-[1px] bg-indigo-800/80" />
            <div className="text-center px-2">
              <span className="text-xs text-indigo-300 block">پیشرفت کل</span>
              <span className="text-xl font-black text-[#6366F1]">{currentPersona.progressPercent}٪</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Active Course & Dynamic Roadmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left/Main Column: Active Course Cover & Progress */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-[#1E1B4B] border border-[#6366F1]/30 rounded-3xl overflow-hidden shadow-xl p-6 md:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#6366F1]" />
                <h3 className="font-bold text-lg text-white">دوره فعال شما</h3>
              </div>
              <button 
                onClick={onOpenAssessment}
                className="text-xs text-indigo-300 hover:text-white bg-[#6366F1]/10 hover:bg-[#6366F1]/30 px-3 py-1.5 rounded-xl border border-[#6366F1]/30 transition flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#6366F1]" />
                <span>تغییر مسیر با تعیین سطح هوشمند</span>
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-[#6366F1]/40 group">
              <img 
                src={activeCourse.coverImage} 
                alt={activeCourse.title} 
                className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B4B] via-[#1E1B4B]/60 to-transparent flex flex-col justify-end p-6">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#6366F1] text-white w-max mb-2">
                  {activeCourse.category} • {activeCourse.level}
                </span>
                <h2 className="text-2xl font-black text-white">{activeCourse.title}</h2>
                <p className="text-sm text-indigo-200 mt-1 line-clamp-1">{activeCourse.description}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-indigo-300">پیشرفت دوره: {activeCourse.completedLessons} از {activeCourse.totalLessons} درس</span>
                <span className="font-bold text-[#6366F1]">{Math.round((activeCourse.completedLessons / activeCourse.totalLessons) * 100)}٪</span>
              </div>
              <div className="w-full h-3 bg-indigo-950 rounded-full overflow-hidden border border-[#6366F1]/30">
                <div 
                  className="h-full bg-gradient-to-r from-[#6366F1] to-indigo-400 transition-all duration-500"
                  style={{ width: `${(activeCourse.completedLessons / activeCourse.totalLessons) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-4 text-xs text-indigo-300">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-[#6366F1]" />
                  {activeCourse.duration}
                </span>
                <span>مدرس: {activeCourse.instructor}</span>
              </div>
              <button 
                onClick={() => onStartLesson?.(activeCourse.id)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#6366F1] to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold shadow-lg shadow-[#6366F1]/40 transition flex items-center gap-2"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>ادامه یادگیری درس</span>
              </button>
            </div>
          </div>

          {/* AI Debug Assistant Quick Prompt */}
          <div className="bg-gradient-to-br from-indigo-950 to-[#1E1B4B] border border-[#6366F1]/40 rounded-3xl p-6 md:p-8 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white shadow-lg shadow-[#6366F1]/40">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">دستیار رفع خطای فارسی هوش مصنوعی</h3>
                <p className="text-xs text-indigo-300">خطای کدت رو اینجا بپرس تا در کمتر از ۵ ثانیه راهنمایی‌ات کنیم</p>
              </div>
            </div>
            
            <div className="relative">
              <textarea 
                rows={3}
                placeholder="مثلاً: خطای TypeError: Cannot read properties of undefined (reading 'map') در جاوااسکریپت دارم..."
                className="w-full bg-indigo-950/80 border border-[#6366F1]/40 rounded-2xl p-4 text-sm text-white placeholder-indigo-400 focus:outline-none focus:border-[#6366F1] resize-none"
              ></textarea>
              <button 
                onClick={() => onStartLesson?.(activeCourse.id)}
                className="absolute left-3 bottom-4 px-4 py-2 rounded-xl bg-[#6366F1] hover:bg-indigo-600 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-[#6366F1]/40"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>تحلیل با AI</span>
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Dynamic Roadmap & Checklist */}
        <div className="space-y-6">
          
          <div className="bg-[#1E1B4B] border border-[#6366F1]/30 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#6366F1]" />
                <h3 className="font-bold text-lg text-white">نقشه راه پویا (Roadmap)</h3>
              </div>
              <span className="text-xs bg-[#6366F1]/20 text-indigo-300 px-2.5 py-1 rounded-full border border-[#6366F1]/40">
                {currentPersona.name}
              </span>
            </div>

            <div className="space-y-4 relative before:absolute before:right-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#6366F1]/30">
              
              <div className="relative flex items-start gap-4 group">
                <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 z-10 shadow-md shadow-emerald-500/40">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">مبانی و سینتکس پایه</h4>
                  <p className="text-xs text-indigo-300 mt-0.5">متغیرها، حلقه‌ها و توابع کلیدی</p>
                  <span className="text-[10px] text-emerald-400 font-semibold mt-1 inline-block">تکمیل شده</span>
                </div>
              </div>

              <div className="relative flex items-start gap-4 group">
                <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 z-10 shadow-md shadow-emerald-500/40">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">کار با توابع و آرایه‌ها</h4>
                  <p className="text-xs text-indigo-300 mt-0.5">مدیریت داده‌ها و متدها</p>
                  <span className="text-[10px] text-emerald-400 font-semibold mt-1 inline-block">تکمیل شده</span>
                </div>
              </div>

              <div className="relative flex items-start gap-4 group">
                <div className="w-7 h-7 rounded-full bg-[#6366F1] text-white flex items-center justify-center shrink-0 z-10 shadow-lg shadow-[#6366F1]/50 animate-bounce">
                  <Play className="w-3.5 h-3.5 fill-white" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">برنامه‌نویسی ناهمگام (Async/Await)</h4>
                  <p className="text-xs text-indigo-300 mt-0.5">درخواست‌های شبکه و مدیریت خطا</p>
                  <span className="text-[10px] text-[#6366F1] font-bold mt-1 inline-block">در حال مطالعه</span>
                </div>
              </div>

              <div className="relative flex items-start gap-4 group opacity-60">
                <div className="w-7 h-7 rounded-full bg-indigo-950 border border-indigo-700 text-indigo-400 flex items-center justify-center shrink-0 z-10">
                  4
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">ساخت پروژه نهایی و اتصال به API</h4>
                  <p className="text-xs text-indigo-300 mt-0.5">پروژه کاربردی برای رزومه</p>
                  <span className="text-[10px] text-indigo-400 mt-1 inline-block">قفل شده</span>
                </div>
              </div>

            </div>
          </div>

          {/* Today's Checklist */}
          <div className="bg-[#1E1B4B] border border-[#6366F1]/30 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="font-bold text-base text-white">چک‌لیست درس‌های امروز</h3>
            
            <div className="space-y-2.5">
              {[
                { id: '1', title: 'مشاهده ویدیوی آموزشی بخش Async' },
                { id: '2', title: 'حل چالش کدنویسی شماره ۱۲' },
                { id: '3', title: 'تمرین رفع باگ با دستیار AI' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  className={`w-full text-right p-3 rounded-xl border transition flex items-center gap-3 ${
                    completedItems[item.id] 
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200' 
                      : 'bg-indigo-950/40 border-[#6366F1]/30 text-indigo-200 hover:border-[#6366F1]'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition ${
                    completedItems[item.id] ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-indigo-500'
                  }`}>
                    {completedItems[item.id] && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <span className={`text-xs font-medium ${completedItems[item.id] ? 'line-through opacity-75' : ''}`}>
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
