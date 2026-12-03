import React, { useState } from 'react';
import { Check, Zap, Crown, Shield, ArrowRight, Sparkles, HelpCircle } from 'lucide-react';
import { Persona } from '../types';

interface PricingPageProps {
  currentPersona: Persona;
  onSelectPlan: (plan: 'free' | 'pro' | 'business') => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ currentPersona = {}, onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleSubscribe = (plan: 'free' | 'pro' | 'business') => {
    onSelectPlan?.(plan);
    setSuccessToast(
      plan === 'free' 
        ? 'پلن رایگان فعال است.' 
        : plan === 'pro' 
          ? `اشتراک حرفه‌ای (Pro) با موفقیت برای ${currentPersona.name} فعال شد!` 
          : `اشتراک تجاری (Business) با موفقیت برای ${currentPersona.name} فعال شد!`
    );
    setTimeout(() => setSuccessToast(null), 4000);
  };

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      
      {successToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-400 font-bold text-sm animate-bounce">
          <Check className="w-5 h-5" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#6366F1]/30 text-indigo-200 border border-[#6366F1]/50">
          سرمایه‌گذاری روی آینده شغلی
        </span>
        <h2 className="text-3xl lg:text-4xl font-black text-white">
          تعرفه‌های هوشمند kodevra.ai
        </h2>
        <p className="text-sm text-indigo-200 leading-relaxed">
          پلن متناسب با نیاز {currentPersona.name} را انتخاب کنید و بدون محدودیت به مسیرهای یادگیری و دستیار هوش مصنوعی دسترسی داشته باشید.
        </p>

        {/* Billing Toggle */}
        <div className="inline-flex items-center p-1.5 bg-[#1E1B4B] border border-[#6366F1]/40 rounded-2xl shadow-lg mt-4">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition ${
              billingCycle === 'monthly'
                ? 'bg-[#6366F1] text-white shadow-md'
                : 'text-indigo-300 hover:text-white'
            }`}
          >
            پرداخت ماهانه
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              billingCycle === 'yearly'
                ? 'bg-[#6366F1] text-white shadow-md'
                : 'text-indigo-300 hover:text-white'
            }`}
          >
            <span>پرداخت سالانه</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500 text-white font-extrabold">
              ۲۰٪ تخفیف
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        
        {/* FREE PLAN */}
        <div className="bg-[#1E1B4B] border border-[#6366F1]/30 rounded-3xl p-8 flex flex-col justify-between shadow-xl relative group hover:border-[#6366F1] transition">
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-indigo-950 border border-[#6366F1]/40 flex items-center justify-center text-indigo-300">
              <Zap className="w-6 h-6" />
            </div>

            <div>
              <span className="text-xs font-bold text-indigo-400">آغاز مسیر</span>
              <h3 className="text-2xl font-black text-white mt-1">پلن رایگان</h3>
              <p className="text-xs text-indigo-300 mt-2">مناسب برای شروع تست تعیین سطح و آشنایی با پلتفرم</p>
            </div>

            <div className="flex items-baseline gap-1 py-4 border-y border-[#6366F1]/20">
              <span className="text-3xl font-black text-white">۰</span>
              <span className="text-xs text-indigo-300">تومان / همیشه رایگان</span>
            </div>

            <ul className="space-y-3 text-xs text-indigo-200">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>تست هوشمند تعیین سطح</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>۵ پیام روزانه در چت هوش مصنوعی</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>دسترسی به دروس مقدماتی</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleSubscribe('free')}
            className="w-full mt-8 py-3.5 rounded-xl bg-indigo-950 hover:bg-indigo-900 border border-[#6366F1]/40 text-indigo-200 font-bold text-xs transition"
          >
            پلن فعلی شما
          </button>
        </div>

        {/* PRO PLAN (Featured) */}
        <div className="bg-gradient-to-b from-[#1E1B4B] to-indigo-950 border-2 border-[#6366F1] rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative group scale-105 z-10">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#6366F1] text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg shadow-[#6366F1]/50">
            محبوب‌ترین انتخاب {currentPersona.name}
          </div>

          <div className="space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white shadow-lg shadow-[#6366F1]/50">
              <Crown className="w-6 h-6" />
            </div>

            <div>
              <span className="text-xs font-bold text-indigo-300">حرفه‌ای برای تسریع رشد</span>
              <h3 className="text-2xl font-black text-white mt-1">پلن حرفه‌ای (Pro)</h3>
              <p className="text-xs text-indigo-300 mt-2">مناسب برای ورود سریع به بازار کار و رفع کامل باگ‌ها</p>
            </div>

            <div className="flex items-baseline gap-1 py-4 border-y border-[#6366F1]/30">
              <span className="text-4xl font-black text-white">
                {billingCycle === 'monthly' ? '$15' : '$12'}
              </span>
              <span className="text-xs text-indigo-300">{billingCycle === 'monthly' ? '/ ماهانه' : '/ ماه (سالانه)'}</span>
            </div>

            <ul className="space-y-3 text-xs text-indigo-100">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>دستیار هوش مصنوعی کامل و نامحدود</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>دسترسی به تمام دوره‌ها و کاتالوگ</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>ابزار کدریویو هوشمند بی‌نهایت</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>نقشه راه پویا و آپدیت هفتگی</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleSubscribe('pro')}
            className="w-full mt-8 py-3.5 rounded-xl bg-[#6366F1] hover:bg-indigo-600 text-white font-bold text-xs shadow-lg shadow-[#6366F1]/40 transition flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>ارتقا به پلن حرفه‌ای ($15)</span>
          </button>
        </div>

        {/* BUSINESS PLAN */}
        <div className="bg-[#1E1B4B] border border-[#6366F1]/30 rounded-3xl p-8 flex flex-col justify-between shadow-xl relative group hover:border-[#6366F1] transition">
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-indigo-950 border border-[#6366F1]/40 flex items-center justify-center text-indigo-300">
              <Shield className="w-6 h-6" />
            </div>

            <div>
              <span className="text-xs font-bold text-indigo-400">حرفه‌ای ارشد (تیم و شرکت)</span>
              <h3 className="text-2xl font-black text-white mt-1">پلن تجاری (Business)</h3>
              <p className="text-xs text-indigo-300 mt-2">همراه با پروژه‌های واقعی رزومه‌ساز و گیت‌هاب</p>
            </div>

            <div className="flex items-baseline gap-1 py-4 border-y border-[#6366F1]/20">
              <span className="text-4xl font-black text-white">
                {billingCycle === 'monthly' ? '$29' : '$24'}
              </span>
              <span className="text-xs text-indigo-300">{billingCycle === 'monthly' ? '/ ماهانه' : '/ ماه (سالانه)'}</span>
            </div>

            <ul className="space-y-3 text-xs text-indigo-200">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>تمام امکانات پلن حرفه‌ای</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>پروژه‌های رزومه‌ساز پیشرفته</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>اتصال و همگام‌سازی گیت‌هاب (GitHub)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>پشتیبانی اختصاصی مربی انسانی</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleSubscribe('business')}
            className="w-full mt-8 py-3.5 rounded-xl bg-indigo-950 hover:bg-indigo-900 border border-[#6366F1]/40 text-indigo-200 font-bold text-xs transition"
          >
            <span>انتخاب پلن تجاری ($29)</span>
          </button>
        </div>

      </div>

    </div>
  );
};
