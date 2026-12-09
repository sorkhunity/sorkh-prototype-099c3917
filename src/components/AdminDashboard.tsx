import React, { useEffect, useState } from 'react';
import { ShieldAlert, Users, Building2, CheckCircle2, Clock, Trash2, Mail, Phone, RefreshCw, Layers } from 'lucide-react';
import { db } from '../lib/db';

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  created_at?: string;
}

interface SubscriptionRecord {
  id: string;
  user_email?: string;
  plan: string;
  status: string;
  created_at?: string;
}

interface OrganizationRequest {
  id: string;
  requesterName?: string;
  workEmail?: string;
  contact?: string;
  representativeRole?: string;
  needs?: string;
  services?: string[];
  status?: string;
  created_at?: string;
}

interface AdminDashboardProps {
  currentUserEmail: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentUserEmail }) => {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [subscriptions, setSubscriptions] = useState<SubscriptionRecord[]>([]);
  const [orgRequests, setOrgRequests] = useState<OrganizationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const isOwner = currentUserEmail?.toLowerCase() === 'admin@kodevra.ai';

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [uList, sList, oList] = await Promise.all([
        db.list('users').catch(() => []),
        db.list('subscriptions').catch(() => []),
        db.list('organization_requests').catch(() => [])
      ]);

      setUsers(uList as UserRecord[]);
      setSubscriptions(sList as SubscriptionRecord[]);
      setOrgRequests(oList as OrganizationRequest[]);
    } catch (err: any) {
      setError('خطا در بارگذاری اطلاعات پنل مدیریت.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const unsubU = db.subscribe('users', loadData);
    const unsubS = db.subscribe('subscriptions', loadData);
    const unsubO = db.subscribe('organization_requests', loadData);
    return () => {
      unsubU();
      unsubS();
      unsubO();
    };
  }, []);

  const handleDeleteUser = async (id: string) => {
    if (!window.confirm('آیا از حذف این کاربر اطمینان دارید؟')) return;
    try {
      await db.remove('users', id);
      setSuccessMessage('کاربر با موفقیت حذف شد.');
      loadData();
    } catch (e) {
      setError('خطا در حذف کاربر.');
    }
  };

  const handleUpdateOrgStatus = async (id: string, status: string) => {
    try {
      await db.update('organization_requests', id, { status });
      setSuccessMessage('وضعیت درخواست سازمانی به‌روز شد.');
      loadData();
    } catch (e) {
      setError('خطا در به‌روزرسانی درخواست.');
    }
  };

  if (!isOwner) {
    return (
      <div className="min-h-[70dvh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-rose-500/20 rounded-2xl flex items-center justify-center text-rose-400 mb-4 border border-rose-500/30">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-white mb-2">دسترسی غیرمجاز</h2>
        <p className="text-indigo-200/80 max-w-md text-sm mb-6">
          این داشبورد صرفاً برای مدیر ارشد پلتفرم (<code className="text-amber-300 font-mono">admin@kodevra.ai</code>) محفوظ است. ایمیل فعلی شما: <span className="font-mono text-amber-300">{currentUserEmail || 'وارد نشده'}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-start">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#131135] p-6 rounded-2xl border border-[#6366F1]/40 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6366F1]/20 text-[#6366F1] text-xs font-bold border border-[#6366F1]/30">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>داشبورد مدیریت اختصاصی مالک (Admin)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">مدیریت کاربران، اشتراک‌ها و درخواست‌های سازمانی</h1>
          <p className="text-xs text-indigo-300">مختص ایمیل مالک: <span className="font-mono font-bold text-amber-300">{currentUserEmail}</span></p>
        </div>

        <button
          onClick={loadData}
          disabled={loading}
          className="px-4 py-2.5 rounded-xl bg-[#6366F1] hover:bg-indigo-600 text-white font-bold text-sm flex items-center gap-2 shadow-lg transition self-start md:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>بروزرسانی داده‌ها</span>
        </button>
      </div>

      {successMessage && (
        <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 p-4 rounded-xl text-sm flex items-center justify-between">
          <span>{successMessage}</span>
          <button onClick={() => setSuccessMessage('')} className="text-xs text-emerald-400 hover:text-emerald-200">بستن</button>
        </div>
      )}

      {error && (
        <div className="bg-rose-500/15 border border-rose-500/40 text-rose-300 p-4 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-[#131135] p-6 rounded-2xl border border-indigo-950 shadow-lg space-y-2">
          <div className="flex items-center justify-between text-indigo-300 text-sm">
            <span>کل کاربران ثبت‌نامی</span>
            <Users className="w-5 h-5 text-[#6366F1]" />
          </div>
          <div className="text-3xl font-black text-white">{users.length}</div>
          <p className="text-xs text-indigo-400">کاربران فعال در سیستم</p>
        </div>

        <div className="bg-[#131135] p-6 rounded-2xl border border-indigo-950 shadow-lg space-y-2">
          <div className="flex items-center justify-between text-indigo-300 text-sm">
            <span>اشتراک‌های فعال</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-white">{subscriptions.filter(s => s.status === 'active').length}</div>
          <p className="text-xs text-emerald-400">اشتراک ویژه و پرو</p>
        </div>

        <div className="bg-[#131135] p-6 rounded-2xl border border-indigo-950 shadow-lg space-y-2">
          <div className="flex items-center justify-between text-indigo-300 text-sm">
            <span>درخواست‌های سازمانی (B2B)</span>
            <Building2 className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-3xl font-black text-white">{orgRequests.length}</div>
          <p className="text-xs text-amber-400">شرکت‌ها و سازمان‌ها</p>
        </div>
      </div>

      {/* Section 1: Business Organization Requests */}
      <div className="bg-[#131135] rounded-2xl border border-[#6366F1]/30 shadow-xl overflow-hidden">
        <div className="p-6 border-b border-indigo-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">درخواست‌های سازمانی و بیزنس‌ها</h2>
              <p className="text-xs text-indigo-300">متقاضیان آموزش سازمانی و پکیج‌های اختصاصی تیمی</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
            {orgRequests.length} درخواست
          </span>
        </div>

        {orgRequests.length === 0 ? (
          <div className="p-12 text-center text-indigo-300 text-sm">
            هنوز هیچ درخواست سازمانی ثبت نشده است.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="border-b border-indigo-950 bg-indigo-950/40 text-indigo-300 font-bold text-xs">
                  <th className="p-4">نام سازمان / نماینده</th>
                  <th className="p-4">ایمیل و تماس</th>
                  <th className="p-4">نقش نماینده</th>
                  <th className="p-4">توضیحات و نیازها</th>
                  <th className="p-4">وضعیت</th>
                  <th className="p-4 text-center">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-950">
                {orgRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-white/[0.02] transition">
                    <td className="p-4 font-bold text-white">{req.requesterName || 'ناشناس'}</td>
                    <td className="p-4 text-xs space-y-1">
                      <div className="flex items-center gap-1.5 text-indigo-200">
                        <Mail className="w-3.5 h-3.5 text-[#6366F1]" />
                        <span className="font-mono">{req.workEmail || 'بدون ایمیل'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-indigo-300">
                        <Phone className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="font-mono">{req.contact || 'بدون شماره'}</span>
                      </div>
                    </td>
                    <td className="p-4 text-xs text-indigo-200">{req.representativeRole || '-'}</td>
                    <td className="p-4 text-xs text-indigo-200 max-w-xs truncate" title={req.needs}>
                      {req.needs || 'بدون شرح نیاز'}
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold inline-block ${
                        req.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                        req.status === 'rejected' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                        'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      }`}>
                        {req.status === 'approved' ? 'تایید شده' : req.status === 'rejected' ? 'رد شده' : 'در حال بررسی'}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleUpdateOrgStatus(req.id, 'approved')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-500/30 transition"
                        >
                          تایید
                        </button>
                        <button
                          onClick={() => handleUpdateOrgStatus(req.id, 'rejected')}
                          className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-bold border border-rose-500/30 transition"
                        >
                          رد
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Section 2: Subscribed & Registered Users */}
      <div className="bg-[#131135] rounded-2xl border border-[#6366F1]/30 shadow-xl overflow-hidden">
        <div className="p-6 border-b border-indigo-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/30 flex items-center justify-center text-[#6366F1]">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">کاربران ثبت‌نامی و اشتراک‌داران</h2>
              <p className="text-xs text-indigo-300">لیست تمامی حساب‌های ایجاد شده و وضعیت اشتراک آن‌ها</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#6366F1]/20 text-[#6366F1] text-xs font-bold border border-[#6366F1]/30">
            {users.length} کاربر
          </span>
        </div>

        {users.length === 0 ? (
          <div className="p-12 text-center text-indigo-300 text-sm">
            هنوز کاربری ثبت‌نام نکرده است. (از طریق دکمه ورود/ثبت‌نام می‌توانید تست کنید)
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="border-b border-indigo-950 bg-indigo-950/40 text-indigo-300 font-bold text-xs">
                  <th className="p-4">نام کاربر</th>
                  <th className="p-4">ایمیل حساب</th>
                  <th className="p-4">نقش دسترسی</th>
                  <th className="p-4">وضعیت اشتراک</th>
                  <th className="p-4 text-center">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-950">
                {users.map((user) => {
                  const sub = subscriptions.find(s => s.user_email?.toLowerCase() === user.email?.toLowerCase());
                  return (
                    <tr key={user.id} className="hover:bg-white/[0.02] transition">
                      <td className="p-4 font-bold text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#6366F1] flex items-center justify-center text-white text-xs font-bold">
                          {(user.name || user.email || 'U')[0].toUpperCase()}
                        </div>
                        <span>{user.name || 'بدون نام'}</span>
                      </td>
                      <td className="p-4 font-mono text-xs text-indigo-200">{user.email}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold inline-block ${
                          user.email?.toLowerCase() === 'admin@kodevra.ai' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                          'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                        }`}>
                          {user.email?.toLowerCase() === 'admin@kodevra.ai' ? 'مالک (Admin)' : 'کاربر عادی'}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold inline-block ${
                          sub?.status === 'active' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                          'bg-slate-500/20 text-slate-300 border border-slate-500/30'
                        }`}>
                          {sub?.status === 'active' ? `اشتراک ${sub.plan === 'business' ? 'سازمانی' : 'پرو'}` : 'عضویت رایگان'}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        {user.email?.toLowerCase() !== 'admin@kodevra.ai' && (
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="p-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-bold border border-rose-500/30 transition inline-flex items-center gap-1"
                            title="حذف کاربر"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>حذف</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
