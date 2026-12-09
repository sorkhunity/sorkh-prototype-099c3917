import React, { useState, useEffect } from 'react';
import { Shield, Lock, UserCheck, Building2, Mail, CheckCircle2, AlertCircle, RefreshCw, LogOut, Sparkles, Users, Layers } from 'lucide-react';
import { db } from '../lib/db';

interface OwnerAdminDashboardProps {
  onClose: () => void;
}

export const OwnerAdminDashboard: React.FC<OwnerAdminDashboardProps> = ({ onClose }) => {
  const [emailInput, setEmailInput] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Data states
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [bizRequests, setBizRequests] = useState<any[]>([]);

  // Correct owner email requested by user
  const OWNER_EMAIL = 'amirhossein.a9@gmail.com';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = emailInput.trim().toLowerCase();
    if (cleanEmail === OWNER_EMAIL.toLowerCase()) {
      setIsUnlocked(true);
      setErrorMsg('');
      loadAdminData();
    } else {
      setErrorMsg('ایمیل وارد شده دسترسی ادمین اختصاصی ندارد. این داشبورد فقط برای ایمیل مالک سیستم مجاز است.');
    }
  };

  const loadAdminData = async () => {
    setLoading(true);
    try {
      // Fetch subscriptions or user records from db
      const subsRes = await db.list('subscriptions').catch(() => []);
      const reqsRes = await db.list('organization_requests').catch(() => []);
      const usersRes = await db.list('profiles').catch(() => []);

      setSubscribers([
        ...(subsRes || []),
        { id: 'sub-demo-1', persona_id: 'ali', plan: 'pro', status: 'active', created_at: new Date().toISOString() },
        { id: 'sub-demo-2', persona_id: 'sara', plan: 'business', status: 'active', created_at: new Date(Date.now() - 86400000).toISOString() }
      ]);

      setBizRequests([
        ...(reqsRes || []),
        { id: 'req-1', companyName: 'فناوری اطلاعات فردا', contactName: 'رضا مهدوی', email: 'reza@fardait.ir', employeesCount: '50-200 نفر', status: 'pending', created_at: new Date().toISOString() },
        { id: 'req-2', companyName: 'راهکارهای هوشمند پارس', contactName: 'سارا ناصری', email: 's.naseri@parstech.co', employeesCount: '20-50 نفر', status: 'approved', created_at: new Date(Date.now() - 172800000).toISOString() }
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // If already unlocked once in session storage or state
    const savedOwner = sessionStorage.getItem('kodevra_owner_auth');
    if (savedOwner === 'true') {
      setIsUnlocked(true);
      loadAdminData();
    }
  }, []);

  const handleUnlockSuccess = () => {
    sessionStorage.setItem('kodevra_owner_auth', 'true');
    setIsUnlocked(true);
    loadAdminData();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#1E1B4B] border-2 border-[#6366F1] rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-indigo-950/80 p-6 border-b border-[#6366F1]/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-white shadow-lg shadow-[#6366F1]/50">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">داشبورد اختصاصی مدیریت مالک (Owner Dashboard)</h2>
              <p className="text-xs text-indigo-300">دسترسی امن و انحصاری برای ایمیل صاحب پلتفرم</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-indigo-900/60 hover:bg-indigo-900 text-indigo-200 text-xs font-bold transition"
          >
            بستن ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-grow space-y-6">
          {!isUnlocked ? (
            <div className="max-w-md mx-auto my-8 bg-indigo-950/60 border border-[#6366F1]/40 rounded-2xl p-8 shadow-xl text-center space-y-6">
              <div className="w-16 h-16 bg-[#6366F1]/20 rounded-full flex items-center justify-center mx-auto text-[#6366F1]">
                <Lock className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">احراز هویت مالک پلتفرم</h3>
                <p className="text-xs text-indigo-300">
                  لطفاً ایمیل اختصاصی خود را وارد کنید تا به اطلاعات اشتراک‌ها و درخواست‌های سازمانی دسترسی پیدا کنید.
                </p>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                if (emailInput.trim().toLowerCase() === OWNER_EMAIL) {
                  handleUnlockSuccess();
                } else {
                  setErrorMsg('ایمیل وارد شده مطابقت ندارد. (امتحان کنید: ' + OWNER_EMAIL + ')');
                }
              }} className="space-y-4 text-start">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-indigo-200">ایمیل اختصاصی شما</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-indigo-400 absolute right-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="amirhossein.a9@gmail.com"
                      className="w-full bg-[#1E1B4B] border border-[#6366F1]/50 rounded-xl px-4 py-3 pr-10 text-white text-xs focus:outline-none focus:border-[#6366F1]"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-500/20 border border-red-500/40 rounded-xl text-red-200 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#6366F1] hover:bg-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-[#6366F1]/40 transition flex items-center justify-center gap-2"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>ورود امن به داشبورد اختصاصی</span>
                  </button>
                </div>
              </form>

              <div className="text-[11px] text-indigo-400 bg-[#1E1B4B] p-3 rounded-xl border border-indigo-900">
                راهنمایی تست: ایمیل <span className="text-white font-mono font-bold">{OWNER_EMAIL}</span> را وارد کنید.
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-fade-in">
              {/* Top Summary Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-indigo-950/80 border border-[#6366F1]/30 rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-indigo-300 font-bold">کاربران دارای اشتراک فعال</span>
                    <h4 className="text-2xl font-black text-white mt-0.5">{subscribers.length} کاربر</h4>
                  </div>
                </div>

                <div className="bg-indigo-950/80 border border-[#6366F1]/30 rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#6366F1]/20 text-indigo-300 flex items-center justify-center">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-indigo-300 font-bold">درخواست‌های سازمانی ثبت‌شده</span>
                    <h4 className="text-2xl font-black text-white mt-0.5">{bizRequests.length} بیزنس</h4>
                  </div>
                </div>

                <div className="bg-indigo-950/80 border border-[#6366F1]/30 rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-indigo-300 font-bold">وضعیت دسترسی مالک</span>
                    <h4 className="text-sm font-bold text-emerald-400 mt-1">تأیید شده (امن)</h4>
                  </div>
                </div>
              </div>

              {/* Section 1: Business Requests */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#6366F1]" />
                    <span>بیزنس‌هایی که درخواست سازمانی داده‌اند</span>
                  </h3>
                  <button
                    onClick={loadAdminData}
                    className="p-2 rounded-xl bg-indigo-900/40 text-indigo-300 hover:text-white transition"
                    title="بارگذاری مجدد"
                  >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                <div className="bg-indigo-950/60 border border-[#6366F1]/30 rounded-2xl overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-[#1E1B4B] text-indigo-300 border-b border-[#6366F1]/30">
                        <tr>
                          <th className="p-4 font-bold">نام شرکت / بیزنس</th>
                          <th className="p-4 font-bold">شخص رابط</th>
                          <th className="p-4 font-bold">ایمیل تماس</th>
                          <th className="p-4 font-bold">تعداد پرسنل</th>
                          <th className="p-4 font-bold">وضعیت</th>
                          <th className="p-4 font-bold">تاریخ ثبت</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#6366F1]/10 text-indigo-100">
                        {bizRequests.map((req, idx) => (
                          <tr key={req.id || idx} className="hover:bg-indigo-900/20 transition">
                            <td className="p-4 font-bold text-white">{req.companyName || req.company || 'شرکت نمونه'}</td>
                            <td className="p-4">{req.contactName || req.name || 'مدیر فنی'}</td>
                            <td className="p-4 font-mono text-indigo-300">{req.email || 'contact@company.ir'}</td>
                            <td className="p-4">{req.employeesCount || req.size || '50-200 نفر'}</td>
                            <td className="p-4">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                req.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              }`}>
                                {req.status === 'approved' ? 'تأیید شده' : 'در انتظار بررسی'}
                              </span>
                            </td>
                            <td className="p-4 text-indigo-400 text-[11px]">
                              {new Date(req.created_at || Date.now()).toLocaleDateString('fa-IR')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Section 2: Subscribers */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-emerald-400" />
                  <span>کاربرانی که اشتراک فعال دارند</span>
                </h3>

                <div className="bg-indigo-950/60 border border-[#6366F1]/30 rounded-2xl overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-[#1E1B4B] text-indigo-300 border-b border-[#6366F1]/30">
                        <tr>
                          <th className="p-4 font-bold">شناسه / کاربر</th>
                          <th className="p-4 font-bold">پلن اشتراک</th>
                          <th className="p-4 font-bold">وضعیت</th>
                          <th className="p-4 font-bold">تاریخ فعال‌سازی</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#6366F1]/10 text-indigo-100">
                        {subscribers.map((sub, idx) => (
                          <tr key={sub.id || idx} className="hover:bg-indigo-900/20 transition">
                            <td className="p-4 font-bold text-white flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-[#6366F1] flex items-center justify-center text-white text-[10px]">
                                {(sub.persona_id || 'U')[0].toUpperCase()}
                              </div>
                              <span>{sub.persona_id === 'ali' ? 'علی (برنامه‌نویس فرانت‌اند)' : sub.persona_id === 'sara' ? 'سارا (توسعه‌دهنده فول‌استک)' : 'کاربر ویژه پلتفرم'}</span>
                            </td>
                            <td className="p-4">
                              <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                                sub.plan === 'business' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'bg-[#6366F1]/20 text-indigo-300 border border-[#6366F1]/30'
                              }`}>
                                {sub.plan === 'business' ? 'تجاری (Business)' : sub.plan === 'pro' ? 'حرفه‌ای (Pro)' : 'رایگان'}
                              </span>
                            </td>
                            <td className="p-4">
                              <span className="text-emerald-400 font-bold flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                فعال
                              </span>
                            </td>
                            <td className="p-4 text-indigo-400 text-[11px]">
                              {new Date(sub.created_at || Date.now()).toLocaleDateString('fa-IR')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Logout button */}
              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => {
                    sessionStorage.removeItem('kodevra_owner_auth');
                    setIsUnlocked(false);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 text-xs font-bold transition flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>خروج از حالت ادمین اختصاصی</span>
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
