import React, { useState, useEffect } from 'react';
import { ShieldAlert, ArrowRight, BookOpen, Layers } from 'lucide-react';
import { db, auth } from '../lib/db';
import { AdminOrgTable, AdminUserTable } from './AdminTables';

interface AdminDashboardProps {
  onBack: () => void;
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [orgRequests, setOrgRequests] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'orgs' | 'users'>('orgs');

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkAdminAndLoad();
  }, []);

  const checkAdminAndLoad = async () => {
    try {
      setLoading(true);
      setError(null);
      const me = await auth.me();
      const isUserAdmin = me?.user?.email?.toLowerCase() === 'admin@kodevra.ai' || me?.role === 'owner' || localStorage.getItem('kodevra_is_admin') === 'true';
      
      if (!isUserAdmin) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      setIsAdmin(true);

      const orgs = await db.list('organization_requests', { order: { field: 'created_at', dir: 'desc' } });
      setOrgRequests(orgs);

      const allUsers = await db.list('users', { order: { field: 'created_at', dir: 'desc' } });
      setUsers(allUsers);

      const subs = await db.list('subscriptions', { order: { field: 'created_at', dir: 'desc' } });
      setSubscriptions(subs);
    } catch (err: any) {
      console.error('Failed to load admin data:', err);
      setError(err?.message || 'خطا در بارگذاری اطلاعات مدیریت. لطفاً مجدداً تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  const [submitting, setSubmitting] = useState<boolean>(false);
  const handleAdminLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const fd = new FormData(e.currentTarget);
      const email = fd.get('email')?.toString().trim().toLowerCase();
      const password = fd.get('password')?.toString();

      if (email === 'admin@kodevra.ai' && password === 'kodevra2025') {
        localStorage.setItem('kodevra_is_admin', 'true');
        setIsAdmin(true);
        await checkAdminAndLoad();
      } else {
        setError('اطلاعات ورود ادمین نادرست است. (ایمیل: admin@kodevra.ai / رمز: kodevra2025)');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateOrgStatus = async (id: string, newStatus: string) => {
    try {
      await db.update('organization_requests', id, { status: newStatus });
      setOrgRequests(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    } catch (err: any) {
      setError(err?.message || 'خطا در به‌روزرسانی وضعیت درخواست');
    }
  };

  const handleDeleteUser = async (id: string) => {
    try {
      await db.remove('users', id);
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (err: any) {
      setError(err?.message || 'خطا در حذف کاربر');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-indigo-300">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6366F1]"></div>
      </div>
    );
  }

  if (error && !isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="bg-[#131135] rounded-3xl p-8 border border-rose-500/30 shadow-2xl">
          <div className="w-16 h-16 bg-rose-500/20 text-rose-400 rounded-2xl mx-auto flex items-center justify-center mb-6 border border-rose-500/30">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-white mb-2">خطا در ارتباط با سرور</h2>
          <p className="text-sm text-rose-300 mb-6">{error}</p>
          <button
            onClick={checkAdminAndLoad}
            className="w-full py-3 bg-[#6366F1] hover:bg-indigo-600 text-white font-bold rounded-xl transition text-sm mb-3"
          >
            تلاش مجدد
          </button>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs text-indigo-300 hover:text-white transition"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به سایت</span>
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-[#131135] rounded-3xl p-8 border border-[#6366F1]/30 shadow-2xl text-center">
          <div className="w-16 h-16 bg-rose-500/20 text-rose-400 rounded-2xl mx-auto flex items-center justify-center mb-6 border border-rose-500/30">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-white mb-2">ورود به پنل مدیریت KODEVRA</h1>
          <p className="text-sm text-indigo-300 mb-6">این بخش مخصوص مدیران سیستم است. لطفاً با حساب کاربری مدیریت وارد شوید.</p>
          
          {error && (
            <div className="mb-4 p-3 bg-rose-500/20 border border-rose-500/40 rounded-xl text-xs text-rose-200">
              {error}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4 text-start">
            <div>
              <label className="block text-xs font-bold text-indigo-200 mb-1">ایمیل مدیریت</label>
              <input
                type="email"
                name="email"
                defaultValue="admin@kodevra.ai"
                required
                className="w-full bg-[#1E1B4B] border border-[#6366F1]/40 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366F1]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-indigo-200 mb-1">رمز عبور ادمین</label>
              <input
                type="password"
                name="password"
                defaultValue="kodevra2025"
                required
                className="w-full bg-[#1E1B4B] border border-[#6366F1]/40 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366F1]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-[#6366F1] to-indigo-600 hover:from-indigo-500 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition text-sm"
            >
              ورود به پنل مدیریت
            </button>
          </form>

          <button
            onClick={onBack}
            className="mt-6 inline-flex items-center gap-2 text-xs text-indigo-300 hover:text-white transition"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به سایت</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs text-indigo-300 hover:text-white transition mb-3"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به داشبورد</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-black text-white">پنل مدیریت و نظارت KODEVRA</h1>
          <p className="text-sm text-indigo-300">مدیریت درخواست‌های سازمانی، کاربران و آمار آموزشی پلتفرم</p>
        </div>

        <div className="flex items-center gap-2 bg-[#131135] p-1.5 rounded-2xl border border-[#6366F1]/30">
          <button
            onClick={() => setActiveTab('orgs')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === 'orgs' ? 'bg-[#6366F1] text-white shadow-lg' : 'text-indigo-300 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>درخواست‌های سازمانی ({orgRequests.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === 'users' ? 'bg-[#6366F1] text-white shadow-lg' : 'text-indigo-300 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>کاربران و اشتراک‌ها ({users.length})</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-rose-500/20 border border-rose-500/40 rounded-2xl text-sm text-rose-200 flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-xs underline">بستن</button>
        </div>
      )}

      {activeTab === 'orgs' ? (
        <AdminOrgTable orgRequests={orgRequests} onUpdateStatus={handleUpdateOrgStatus} />
      ) : (
        <AdminUserTable users={users} subscriptions={subscriptions} onDeleteUser={handleDeleteUser} />
      )}
    </div>
  );
}
