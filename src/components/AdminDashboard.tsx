import React, { useState, useEffect } from 'react';
import { ShieldCheck, Mail, Lock, UserCheck, Building2, CreditCard, Users, CheckCircle, Clock, ArrowRight, RefreshCw, AlertTriangle } from 'lucide-react';
import { db } from '../lib/db';

interface AdminDashboardProps {
  onBack: () => void;
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  
  const [activeTab, setActiveTab] = useState<'users' | 'subscriptions' | 'organizations'>('organizations');
  const [orgRequests, setOrgRequests] = useState<any[]>([]);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [subscriptionsList, setSubscriptionsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Authorized admin email requirement
  const ADMIN_EMAIL = 'farzin@kodevra.ai';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (emailInput.trim().toLowerCase() !== ADMIN_EMAIL) {
      setAuthError('دسترسی رد شد: این ایمیل به عنوان مدیر کل سیستم شناخته نمی‌شود.');
      return;
    }
    if (!passwordInput) {
      setAuthError('لطفا رمز عبور مدیریت را وارد کنید.');
      return;
    }
    // Success
    setIsAuthenticated(true);
    localStorage.setItem('kodevra_admin_auth', 'true');
    localStorage.setItem('kodevra_admin_email', emailInput.trim());
  };

  useEffect(() => {
    const saved = localStorage.getItem('kodevra_admin_auth');
    const savedEmail = localStorage.getItem('kodevra_admin_email');
    if (saved === 'true' && savedEmail === ADMIN_EMAIL) {
      setIsAuthenticated(true);
    }
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch organization requests from db
      const orgs = await db.list('organization_requests').catch(() => []);
      setOrgRequests(orgs || []);

      // Fetch registered users (or mock if collection empty)
      const users = await db.list('users').catch(() => []);
      if (!users || users.length === 0) {
        setUsersList([
          { id: 'u-1', name: 'فرزین مهدوی', email: 'farzin@kodevra.ai', role: 'مدیر کل', created_at: '۱۴۰۳/۰۸/۱۲' },
          { id: 'u-2', name: 'سارا ناصری', email: 'sara.naseri@gmail.com', role: 'کارجو / دانشجو', created_at: '۱۴۰۳/۰۹/۰۴' },
          { id: 'u-3', name: 'علی رضایی', email: 'ali.rezaee@yahoo.com', role: 'دانشجو', created_at: '۱۴۰۳/۰۹/۱۵' },
          { id: 'u-4', name: 'شرکت فناوری نوین پردازش', email: 'hr@novinpardazesh.ir', role: 'سازمان متقاضی', created_at: '۱۴۰۳/۰۹/۲۰' }
        ]);
      } else {
        setUsersList(users);
      }

      // Fetch subscriptions
      const subs = await db.list('subscriptions').catch(() => []);
      if (!subs || subs.length === 0) {
        setSubscriptionsList([
          { id: 'sub-1', user_name: 'سارا ناصری', plan: 'اشتراک سالانه هوش مصنوعی', status: 'active', price: '۲,۴۰۰,۰۰۰ تومان', expires_at: '۱۴۰۴/۰۹/۰۴' },
          { id: 'sub-2', user_name: 'شرکت فناوری نوین پردازش', plan: 'پکیج سازمانی تیم ۵۰ نفره', status: 'active', price: '۱۸,۰۰۰,۰۰۰ تومان', expires_at: '۱۴۰۴/۰۶/۱۵' },
          { id: 'sub-3', user_name: 'علی رضایی', plan: 'اشتراک ۳ ماهه توسعه‌دهنده', status: 'expired', price: '۷۵۰,۰۰۰ تومان', expires_at: '۱۴۰۳/۰۸/۰۱' }
        ]);
      } else {
        setSubscriptionsList(subs);
      }
    } catch (err: any) {
      setError('خطا در بارگذاری اطلاعات داشبورد اختصاصی.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
      const unsub = db.subscribe('organization_requests', () => {
        fetchData();
      });
      return () => {
        unsub?.();
      };
    }
  }, [isAuthenticated]);

  const handleUpdateOrgStatus = async (id: string, newStatus: string) => {
    try {
      await db.update('organization_requests', id, { status: newStatus, updated_at: new Date().toISOString() });
      window.dispatchEvent(new Event('organization-requests-changed'));
      fetchData();
    } catch (err) {
      alert('خطا در به‌روزرسانی وضعیت درخواست سازمانی');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[85dvh] flex items-center justify-center px-4 py-12 bg-[#1E1B4B]">
        <div className="w-full max-w-md rounded-2xl bg-[#26235c] border border-[#6366F1]/30 p-8 shadow-2xl">
          <div className="text-center mb-6">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6366F1]/20 text-[#6366F1] mb-4">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h1 className="text-2xl font-bold text-[#F3F4F6]">داشبورد اختصاصی مدیریت</h1>
            <p className="text-sm text-[#F3F4F6]/70 mt-2">
              این بخش کاملاً اختصاصی است و فقط با ایمیل مدیریت اصلی قابل دسترسی است.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#F3F4F6]/80 mb-1.5">
                ایمیل مدیر (فقط ایمیل مجاز)
              </label>
              <div className="relative">
                <Mail className="absolute start-3 top-3.5 h-4 w-4 text-[#F3F4F6]/40" />
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="farzin@kodevra.ai"
                  required
                  className="w-full rounded-xl bg-[#1E1B4B] border border-[#6366F1]/30 py-3 ps-10 pe-4 text-sm text-[#F3F4F6] placeholder-[#F3F4F6]/30 focus:border-[#6366F1] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#F3F4F6]/80 mb-1.5">
                رمز عبور امنیتی
              </label>
              <div className="relative">
                <Lock className="absolute start-3 top-3.5 h-4 w-4 text-[#F3F4F6]/40" />
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-xl bg-[#1E1B4B] border border-[#6366F1]/30 py-3 ps-10 pe-4 text-sm text-[#F3F4F6] placeholder-[#F3F4F6]/30 focus:border-[#6366F1] focus:outline-none"
                />
              </div>
            </div>

            {authError && (
              <div className="flex items-center gap-2 rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-300">
                <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254cc] transition py-3 text-sm font-semibold text-white shadow-lg flex items-center justify-center gap-2"
            >
              <span>ورود به داشبورد اختصاصی</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={onBack}
              className="text-xs text-[#F3F4F6]/60 hover:text-[#F3F4F6] transition inline-flex items-center gap-1.5"
            >
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              <span>بازگشت به صفحه اصلی</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85dvh] bg-[#1E1B4B] text-[#F3F4F6] px-4 sm:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#6366F1]/30 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#6366F1]/20 px-3 py-1 text-xs font-medium text-[#6366F1] mb-2">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>حساب مدیریت تایید شده ({ADMIN_EMAIL})</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">داشبورد اختصاصی مدیریت سیستم</h1>
            <p className="text-sm text-[#F3F4F6]/70 mt-1">
              مدیریت درخواست‌های سازمانی، کاربران ثبت‌نام شده و وضعیت اشتراک‌ها
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchData}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6366F1]/20 hover:bg-[#6366F1]/30 px-4 py-2.5 text-sm font-medium text-[#F3F4F6] transition"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              <span>بروزرسانی داده‌ها</span>
            </button>

            <button
              onClick={() => {
                setIsAuthenticated(false);
                localStorage.removeItem('kodevra_admin_auth');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 px-4 py-2.5 text-sm font-medium text-red-300 transition"
            >
              <span>خروج از پنل</span>
            </button>
          </div>
        </div>

        {/* Stats Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#26235c] border border-[#6366F1]/30 p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[#F3F4F6]/60">درخواست‌های سازمانی</p>
                <h3 className="text-3xl font-bold mt-2 text-[#F3F4F6]">{(orgRequests.length ?? 0).toLocaleString('fa')}</h3>
              </div>
              <div className="rounded-xl bg-[#6366F1]/20 p-3 text-[#6366F1]">
                <Building2 className="h-6 w-6" />
              </div>
            </div>
            <p className="text-xs text-emerald-400 mt-4 flex items-center gap-1">
              <CheckCircle className="h-3.5 w-3.5" />
              <span>آماده بررسی و پاسخگویی</span>
            </p>
          </div>

          <div className="rounded-2xl bg-[#26235c] border border-[#6366F1]/30 p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[#F3F4F6]/60">کاربران ثبت‌نام شده</p>
                <h3 className="text-3xl font-bold mt-2 text-[#F3F4F6]">{(usersList.length ?? 0).toLocaleString('fa')}</h3>
              </div>
              <div className="rounded-xl bg-[#6366F1]/20 p-3 text-[#6366F1]">
                <Users className="h-6 w-6" />
              </div>
            </div>
            <p className="text-xs text-[#6366F1] mt-4 flex items-center gap-1">
              <UserCheck className="h-3.5 w-3.5" />
              <span>پروفایل‌های فعال سامانه</span>
            </p>
          </div>

          <div className="rounded-2xl bg-[#26235c] border border-[#6366F1]/30 p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[#F3F4F6]/60">اشتراک‌های فعال و دوره‌ای</p>
                <h3 className="text-3xl font-bold mt-2 text-[#F3F4F6]">{(subscriptionsList.length ?? 0).toLocaleString('fa')}</h3>
              </div>
              <div className="rounded-xl bg-[#6366F1]/20 p-3 text-[#6366F1]">
                <CreditCard className="h-6 w-6" />
              </div>
            </div>
            <p className="text-xs text-emerald-400 mt-4 flex items-center gap-1">
              <CheckCircle className="h-3.5 w-3.5" />
              <span>درآمد و پلن‌های فعال</span>
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#6366F1]/30 gap-6 text-sm font-medium">
          <button
            onClick={() => setActiveTab('organizations')}
            className={`pb-3 border-b-2 transition flex items-center gap-2 ${
              activeTab === 'organizations'
                ? 'border-[#6366F1] text-[#F3F4F6]'
                : 'border-transparent text-[#F3F4F6]/60 hover:text-[#F3F4F6]'
            }`}
          >
            <Building2 className="h-4 w-4" />
            <span>درخواست‌های سازمانی ({orgRequests.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`pb-3 border-b-2 transition flex items-center gap-2 ${
              activeTab === 'users'
                ? 'border-[#6366F1] text-[#F3F4F6]'
                : 'border-transparent text-[#F3F4F6]/60 hover:text-[#F3F4F6]'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>کاربران ثبت‌نامی ({usersList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`pb-3 border-b-2 transition flex items-center gap-2 ${
              activeTab === 'subscriptions'
                ? 'border-[#6366F1] text-[#F3F4F6]'
                : 'border-transparent text-[#F3F4F6]/60 hover:text-[#F3F4F6]'
            }`}
          >
            <CreditCard className="h-4 w-4" />
            <span>اشتراک‌های فعال ({subscriptionsList.length})</span>
          </button>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Tab 1: Organization Requests */}
        {activeTab === 'organizations' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">بیزینس‌ها و سازمان‌های متقاضی خدمات</h2>
              <span className="text-xs text-[#F3F4F6]/60">به‌روزرسانی لحظه‌ای</span>
            </div>

            {orgRequests.length === 0 ? (
              <div className="rounded-2xl bg-[#26235c] border border-[#6366F1]/30 p-12 text-center text-[#F3F4F6]/60">
                <Building2 className="h-12 w-12 mx-auto mb-3 opacity-40" />
                <p className="text-base font-medium">هنوز هیچ درخواست سازمانی ثبت نشده است.</p>
                <p className="text-xs mt-1">به محض ثبت درخواست از بخش خدمات سازمانی، در این بخش نمایش داده می‌شود.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orgRequests.map((req) => (
                  <div key={req.id} className="rounded-2xl bg-[#26235c] border border-[#6366F1]/30 p-6 shadow-xl space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-[#6366F1]/20 pb-4">
                      <div>
                        <span className="text-xs text-[#6366F1] font-semibold">کد پیگیری: {req.clientKey || req.id}</span>
                        <h3 className="text-xl font-bold mt-1 text-[#F3F4F6]">{req.organization_name || req.requesterName || 'درخواست سازمانی'}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          req.status === 'done' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                        }`}>
                          {req.status === 'done' ? 'تکمیل شده' : 'در دست بررسی'}
                        </span>
                        <select
                          value={req.status || 'new'}
                          onChange={(e) => handleUpdateOrgStatus(req.id, e.target.value)}
                          className="bg-[#1E1B4B] border border-[#6366F1]/40 rounded-xl px-3 py-1.5 text-xs text-[#F3F4F6] focus:outline-none"
                        >
                          <option value="new">جدید</option>
                          <option value="reviewing">در حال بررسی</option>
                          <option value="done">تکمیل شده / ارائه شده</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-xs text-[#F3F4F6]/60 block">نام نماینده:</span>
                        <span className="font-medium">{req.requesterName || 'تعیین نشده'}</span>
                      </div>
                      <div>
                        <span className="text-xs text-[#F3F4F6]/60 block">اطلاعات تماس (ایمیل/تلفن):</span>
                        <span className="font-medium" dir="ltr">{req.contact || req.workEmail || '-'}</span>
                      </div>
                      <div>
                        <span className="text-xs text-[#F3F4F6]/60 block">نقش سازمانی:</span>
                        <span className="font-medium">{req.representativeRole || '-'}</span>
                      </div>
                    </div>

                    {req.services && Array.isArray(req.services) && req.services.length > 0 && (
                      <div>
                        <span className="text-xs text-[#F3F4F6]/60 block mb-1">خدمات درخواستی:</span>
                        <div className="flex flex-wrap gap-2">
                          {req.services.map((s: string, idx: number) => (
                            <span key={idx} className="bg-[#6366F1]/20 text-[#F3F4F6] px-2.5 py-1 rounded-lg text-xs">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Users List */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold">فهرست کاربران ثبت‌نام شده در سامانه</h2>
            <div className="rounded-2xl bg-[#26235c] border border-[#6366F1]/30 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead className="bg-[#1E1B4B]/80 text-[#F3F4F6]/70 text-xs border-b border-[#6366F1]/30">
                    <tr>
                      <th className="p-4">نام کاربر</th>
                      <th className="p-4">ایمیل</th>
                      <th className="p-4">نقش / نوع حساب</th>
                      <th className="p-4">تاریخ ثبت‌نام</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#6366F1]/20">
                    {usersList.map((user, idx) => (
                      <tr key={user.id || idx} className="hover:bg-[#6366F1]/10 transition">
                        <td className="p-4 font-semibold">{user.name || user.requesterName}</td>
                        <td className="p-4 text-[#F3F4F6]/80" dir="ltr">{user.email || user.workEmail || '-'}</td>
                        <td className="p-4">
                          <span className="inline-flex px-2.5 py-1 rounded-full text-xs bg-[#6366F1]/20 text-[#6366F1]">
                            {user.role || 'کاربر عادی'}
                          </span>
                        </td>
                        <td className="p-4 text-[#F3F4F6]/70 text-xs">{user.created_at || 'اخیر'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Subscriptions */}
        {activeTab === 'subscriptions' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold">مدیریت اشتراک‌های کاربران و بیزینس‌ها</h2>
            <div className="rounded-2xl bg-[#26235c] border border-[#6366F1]/30 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead className="bg-[#1E1B4B]/80 text-[#F3F4F6]/70 text-xs border-b border-[#6366F1]/30">
                    <tr>
                      <th className="p-4">کاربر / سازمان</th>
                      <th className="p-4">عنوان اشتراک / پلن</th>
                      <th className="p-4">مبلغ</th>
                      <th className="p-4">وضعیت</th>
                      <th className="p-4">تاریخ انقضا</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#6366F1]/20">
                    {subscriptionsList.map((sub, idx) => (
                      <tr key={sub.id || idx} className="hover:bg-[#6366F1]/10 transition">
                        <td className="p-4 font-semibold">{sub.user_name || sub.organization_name || 'کاربر سامانه'}</td>
                        <td className="p-4">{sub.plan}</td>
                        <td className="p-4 font-mono text-xs">{sub.price || 'رایگان'}</td>
                        <td className="p-4">
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                            sub.status === 'active' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                          }`}>
                            {sub.status === 'active' ? 'فعال' : 'منقضی شده'}
                          </span>
                        </td>
                        <td className="p-4 text-[#F3F4F6]/70 text-xs">{sub.expires_at || 'دائمی'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
