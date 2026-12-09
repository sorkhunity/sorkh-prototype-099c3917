import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, Sparkles, Code2, HelpCircle } from 'lucide-react';
import { Persona } from '../types';

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPersona: Persona;
  onComplete: (recommendedCourseId: string, level: string) => void;
}

const ASSESSMENT_QUESTIONS = [
  {
    id: 1,
    question: 'کدام حوزه برنامه‌نویسی و فناوری بیشتر برای شما جذاب است؟',
    options: [
      { label: 'فرانت‌اند و طراحی رابط کاربری (React / Next.js / UI)', track: 'frontend', level: 'junior' },
      { label: 'بک‌اند، هوش مصنوعی و داده (Python / AI / APIs)', track: 'ai', level: 'mid' },
      { label: 'توسعه اپلیکیشن موبایل (Flutter / React Native)', track: 'mobile', level: 'junior' },
      { label: 'شروع از صفر و یادگیری مبانی پایه کدنویسی', track: 'fundamentals', level: 'beginner' },
    ],
  },
  {
    id: 2,
    question: 'تجربه قبلی شما در برنامه‌نویسی چقدر است؟',
    options: [
      { label: 'هیچ تجربه قبلی ندارم و کاملاً تازه‌کار هستم', level: 'beginner' },
      { label: 'با اصول اولیه (HTML/CSS یا متغیرها) آشنایی دارم', level: 'junior' },
      { label: 'پروژه‌های کوچکی ساخته‌ام و با منطق برنامه‌نویسی آشنا هستم', level: 'intermediate' },
      { label: 'به صورت حرفه‌ای کار می‌کنم و به دنبال یادگیری مباحث پیشرفته هستم', level: 'advanced' },
    ],
  },
  {
    id: 3,
    question: 'هدف اصلی شما از یادگیری در kodevra.ai چیست؟',
    options: [
      { label: 'ورود سریع به بازار کار و استخدام به عنوان برنامه‌نویس', level: 'career' },
      { label: 'ساخت ایده و استارتاپ شخصی خود', level: 'startup' },
      { label: 'ارتقای مهارت‌های فعلی و تسلط بر هوش مصنوعی', level: 'growth' },
      { label: 'سرگرمی و یادگیری علمی تکنولوژی‌های روز', level: 'hobby' },
    ],
  },
];

export const AssessmentModal: React.FC<AssessmentModalProps> = ({ isOpen, onClose, currentPersona = {}, onComplete }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [result, setResult] = useState<{ level: string; courseId: string; title: string; description: string } | null>(null);

  if (!isOpen) return null;

  const handleSelectOption = (questionIndex: number, optionIndex: number) => {
    const newAnswers = { ...answers, [questionIndex]: optionIndex };
    setAnswers(newAnswers);

    if (currentStep < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Finish questions and show analysis
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        const q1Answer = newAnswers[0] ?? 0;
        let recommendedCourse = 'course-1';
        let levelTitle = 'متوسط (Intermediate)';

        if (q1Answer === 0) {
          recommendedCourse = 'course-1';
          levelTitle = 'فرانت‌اند و React پیشرفته';
        } else if (q1Answer === 1) {
          recommendedCourse = 'course-2';
          levelTitle = 'هوش مصنوعی و Python';
        } else if (q1Answer === 2) {
          recommendedCourse = 'course-3';
          levelTitle = 'موبایل و Flutter';
        } else {
          recommendedCourse = 'course-1';
          levelTitle = 'مبانی برنامه‌نویسی و پایتون';
        }

        setResult({
          level: levelTitle,
          courseId: recommendedCourse,
          title: 'بررسی هوش مصنوعی kodevra.ai انجام شد!',
          description: `بر اساس پاسخ‌های شما، سطح مهارت و علاقه شما تحلیل شد. مسیر اختصاصی شما روی دوره «${levelTitle}» تنظیم شد تا در سریع‌ترین زمان به نتیجه برسید.`,
        });
      }, 2000);
    }
  };

  const handleFinish = () => {
    if (result) {
      onComplete?.(result.courseId, result.level);
    }
    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div 
        className="bg-[#1E1B4B] border border-[#6366F1]/50 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden relative flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="تست تعیین سطح هوشمند"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#6366F1]/30 bg-indigo-950/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white shadow-lg shadow-[#6366F1]/40">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">تست تعیین سطح هوشمند</h3>
              <p className="text-xs text-indigo-300">شناسایی مسیر دقیق یادگیری با AI</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-indigo-900/50 hover:bg-indigo-900 text-indigo-300 hover:text-white flex items-center justify-center transition"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 space-y-6">
          {isAnalyzing ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#6366F1]/20 border-2 border-[#6366F1] flex items-center justify-center text-[#6366F1] animate-spin">
                <Code2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-white">هوش مصنوعی در حال تحلیل پاسخ‌های شماست...</h4>
              <p className="text-xs text-indigo-300 max-w-sm">
                در حال تنظیم نقشه راه شخصی‌سازی شده برای {currentPersona.name || 'کاربر عزیز'}...
              </p>
            </div>
          ) : result ? (
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-black text-white">{result.title}</h4>
                <p className="text-sm text-indigo-200 leading-relaxed px-4">
                  {result.description}
                </p>
              </div>

              <div className="bg-indigo-950/70 border border-[#6366F1]/40 rounded-2xl p-4 text-start space-y-1">
                <span className="text-[11px] font-bold text-[#6366F1]">سطح و دوره پیشنهادی:</span>
                <p className="text-sm font-black text-white">{result.level}</p>
              </div>

              <button
                onClick={handleFinish}
                className="w-full py-3.5 rounded-xl bg-[#6366F1] hover:bg-indigo-600 text-white font-bold text-sm shadow-xl shadow-[#6366F1]/40 transition flex items-center justify-center gap-2"
              >
                <span>ورود به دوره و شروع یادگیری</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Progress bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-indigo-300">
                  <span>سوال {currentStep + 1} از {ASSESSMENT_QUESTIONS.length}</span>
                  <span>{Math.round(((currentStep + 1) / ASSESSMENT_QUESTIONS.length) * 100)}٪</span>
                </div>
                <div className="w-full h-2 bg-indigo-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#6366F1] transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / ASSESSMENT_QUESTIONS.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Question */}
              <div className="space-y-4">
                <h4 className="text-lg font-black text-white leading-relaxed">
                  {ASSESSMENT_QUESTIONS[currentStep].question}
                </h4>

                <div className="space-y-3">
                  {ASSESSMENT_QUESTIONS[currentStep].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(currentStep, idx)}
                      className="w-full p-4 rounded-2xl bg-indigo-950/60 hover:bg-[#6366F1]/20 border border-[#6366F1]/30 hover:border-[#6366F1] text-start text-indigo-100 font-medium text-sm transition flex items-center justify-between group shadow-md"
                    >
                      <span className="group-hover:text-white transition">{opt.label}</span>
                      <div className="w-6 h-6 rounded-lg border border-[#6366F1]/40 flex items-center justify-center group-hover:bg-[#6366F1] group-hover:text-white transition">
                        <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
