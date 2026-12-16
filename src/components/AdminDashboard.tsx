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

  useEffect(() => {
    checkAdminAndLoad();
  }, []);

  const checkAdminAndLoad = async () => {
    try {
      setLoading(true);
      const me = await auth.me();
      // Check if logged in user is admin email or has owner role
      const isUserAdmin = me?.user?.email?.toLowerCase() === 'admin@kodevra.ai' || me?.role === 'owner' || localStorage.getItem('kodevra_is_admin') === 'true';
      
      if (!isUserAdmin) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      setIsAdmin(true);

      // Load organization requests
      const orgs = await db.list('organization_requests', { order: { field: 'created_at', dir: 'desc' } });
      setOrgRequests(orgs);

      // Load users
      const allUsers = await db.list('users', { order: { field: 'created_at', dir: 'desc' } });
      setUsers(allUsers);

      // Load subscriptions
      const subs = await db.list('subscriptions', { order: { field: 'created_at', dir: 'desc' } });
      setSubscriptions(subs);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = fd.get('email')?.toString().trim().toLowerCase();
    const password = fd.get('password')?.toString();

    if (email === 'admin@kodevra.ai' && password === 'kodevra2025') {
      localStorage.setItem('kodevra_is_admin', 'true');
      setIsAdmin(true);
      checkAdminAndLoad();
    } else {
      alert('اطلاعات ورود ادمین نادرست است. (ایمیل: admin@kodevra.ai / رمز: kodevra2025)');
    }
  };

  const handleUpdateOrgStatus = async (id: string, newStatus: string) => {
    try {
      await db.update('organization_requests', id, { status: newStatus });
      setOrgRequests(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    } catch (err) {
      console.error('Failed to update request status', err);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('آیا از حذف این کاربر اطمینان دارید؟')) return;
    try {
      await db.remove('users', id);
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (err) {
      console.error('Failed to delete user', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-indigo-300">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6366F1]"></div>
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

      {activeTab === 'orgs' ? (
        <AdminOrgTable orgRequests={orgRequests} onUpdateStatus={handleUpdateOrgStatus} />
      ) : (
        <AdminUserTable users={users} subscriptions={subscriptions} onDeleteUser={handleDeleteUser} />
      )}
    </div>
  );
}
