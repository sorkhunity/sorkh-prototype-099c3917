import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ArrowRight, Brain, Award, Code, HelpCircle, X } from 'lucide-react';
import { Persona } from '../types';

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (recommendedCourse: string, level: string) => void;
  currentPersona: Persona;
}

export const AssessmentModal: React.FC<AssessmentModalProps> = ({ isOpen, onClose, onComplete, currentPersona = {} }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{ course: string; level: string; desc: string } | null>(null);

  if (!isOpen) return null;

  const questions = [
    {
      question: "هدف اصلی شما از یادگیری برنامه‌نویسی چیست؟",
      options: [
        { text: "ورود سریع به بازار کار و استخدام به عنوان فرانت‌اند کار", course: "جاوااسکریپت مقدماتی تا پیشرفته", level: "مبتدی" },
        { text: "توسعه هوش مصنوعی، یادگیری ماشین و تحلیل داده", course: "پایتون و هوش مصنوعی", level: "متوسط" },
        { text: "ساخت اپلیکیشن‌های وب مدرن با ری‌اکت و نکست‌جی‌اس", course: "ری‌اکت و نکست‌جی‌اس پیشرفته", level: "پیشرفته" },
        { text: "علاقه‌مندم اصول پایه‌ای کامپیوتر و وب را یاد بگیرم", course: "جاوااسکریپت مقدماتی تا پیشرفته", level: "مبتدی" }
      ]
    },
    {
      question: "چه مقدار زمان در روز می‌توانید برای یادگیری و کدنویسی اختصاص دهید؟",
      options: [
        { text: "کمتر از ۱ ساعت (پاره‌وقت و فشرده)", course: "جاوااسکریپت مقدماتی تا پیشرفته", level: "مبتدی" },
        { text: "۱ الی ۳ ساعت (مناسب شاغلین و دانشجویان)", course: "پایتون و هوش مصنوعی", level: "متوسط" },
        { text: "بیشتر از ۳ ساعت (تمرکز تمام‌وقت روی پروژه‌ها)", course: "ری‌اکت و نکست‌جی‌اس پیشرفته", level: "پیشرفته" },
        { text: "روزهای تعطیل زمان بیشتری دارم", course: "جاوااسکریپت مقدماتی تا پیشرفته", level: "مبتدی" }
      ]
    },
    {
      question: "بزرگترین چالش شما در یادگیری برنامه‌نویسی تا به امروز چه بوده است؟",
      options: [
        { text: "سردرگمی میان منابع بی‌شمار و ویدیوهای پراکنده", course: "جاوااسکریپت مقدماتی تا پیشرفته", level: "مبتدی" },
        { text: "نبود راهنمای رفع باگ و خطاها در نیمه‌شب", course: "پایتون و هوش مصنوعی", level: "متوسط" },
        { text: "ندارد؛ قبلاً کدهایی نوشته‌ام و به دنبال پروژه‌های جدی هستم", course: "ری‌اکت و نکست‌جی‌اس پیشرفته", level: "پیشرفته" },
        { text: "پیدا نکردن مسیر درست برای ورود به بازار کار", course: "ری‌اکت و نکست‌جی‌اس پیشرفته", level: "پیشرفته" }
      ]
    }
  ];

  const handleSelectOption = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Finish assessment & simulate AI analysis
      setAnalyzing(true);
      setTimeout(() => {
        setAnalyzing(false);
        const lastOpt = questions[2].options[optionIndex];
        setResult({
          course: lastOpt.course,
          level: lastOpt.level,
          desc: `هوش مصنوعی kodevra مسیر «${lastOpt.course}» را با سطح «${lastOpt.level}» متناسب با سبک یادگیری ${currentPersona.name} شخصی‌سازی کرد.`
        });
      }, 2000);
    }
  };

  const handleFinish = () => {
    if (result) {
      onComplete?.(result.course, result.level);
      onClose?.();
      setStep(0);
      setAnswers([]);
      setResult(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#1E1B4B] border border-[#6366F1]/50 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl text-[#F3F4F6] relative">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#6366F1]/40 to-indigo-900/40 p-6 border-b border-[#6366F1]/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center shadow-lg shadow-[#6366F1]/40">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">تست هوشمند تعیین سطح kodevra.ai</h3>
              <p className="text-xs text-indigo-300">طراحی مسیر یادگیری اختصاصی برای {currentPersona.name}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-indigo-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {analyzing ? (
            <div className="py-12 text-center flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#6366F1]/20 border-2 border-[#6366F1] flex items-center justify-center animate-spin">
                <Sparkles className="w-8 h-8 text-[#6366F1]" />
              </div>
              <h4 className="font-bold text-xl text-white">هوش مصنوعی در حال تحلیل پاسخ‌های شماست...</h4>
              <p className="text-sm text-indigo-300 max-w-sm">
                بررسی نیازها، سطح علمی و زمان آزاد برای ساخت نقشه راه بهینه...
              </p>
            </div>
          ) : result ? (
            <div className="py-6 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#6366F1]/30 text-indigo-300 border border-[#6366F1]/50">
                  سطح تشخیص داده شده: {result.level}
                </span>
                <h4 className="font-extrabold text-2xl text-white">{result.course}</h4>
                <p className="text-sm text-indigo-200 max-w-md mx-auto leading-relaxed">
                  {result.desc}
                </p>
              </div>
              <button
                onClick={handleFinish}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold shadow-lg shadow-[#6366F1]/30 transition flex items-center justify-center gap-2"
              >
                <span>ورود به نقشه راه اختصاصی</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs text-indigo-300">
                <span>سوال {step + 1} از {questions.length}</span>
                <div className="w-32 h-2 bg-indigo-950 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#6366F1] transition-all duration-300"
                    style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <h4 className="text-lg font-bold text-white leading-relaxed">
                {questions[step].question}
              </h4>

              <div className="space-y-3">
                {questions[step].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className="w-full text-right p-4 rounded-xl bg-[#6366F1]/10 hover:bg-[#6366F1]/25 border border-[#6366F1]/30 hover:border-[#6366F1] text-indigo-100 font-medium text-sm transition flex items-center justify-between group"
                  >
                    <span>{option.text}</span>
                    <div className="w-6 h-6 rounded-full bg-white/5 group-hover:bg-[#6366F1] flex items-center justify-center transition shrink-0 ms-3">
                      <ArrowRight className="w-3.5 h-3.5 text-indigo-300 group-hover:text-white" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
