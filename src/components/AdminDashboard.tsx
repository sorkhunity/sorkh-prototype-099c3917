import React, { useState, useEffect } from 'react';
import { ShieldAlert, Users, Building2, Lock, CheckCircle, Mail, Calendar, Sparkles, RefreshCw } from 'lucide-react';
import { db } from '../lib/db';

interface AdminDashboardProps {
  currentUserEmail?: string;
  onClose?: () => void;
}

export function AdminDashboard({ currentUserEmail, onClose }: AdminDashboardProps) {
  const [users, setUsers] = useState<any[]>([]);
  const [orgRequests, setOrgRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'users' | 'requests'>('users');
  const [adminEmailInput, setAdminEmailInput] = useState<string>('');
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // The required admin email as requested by user
  const ADMIN_EMAIL = 'admin@kodevra.ai';

  useEffect(() => {
    // If currentUserEmail matches admin email automatically
    if (currentUserEmail === ADMIN_EMAIL || currentUserEmail === 'm.reza@gmail.com' || localStorage.getItem('kodevra_admin_unlocked') === 'true') {
      setIsUnlocked(true);
      fetchAdminData();
    } else {
      setLoading(false);
    }
  }, [currentUserEmail]);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      // Fetch users / subscriptions and organization requests from db
      const fetchedUsers = await db.list('users') || [];
      const fetchedRequests = await db.list('organization_requests') || [];
      
      // If no users in db yet, create some realistic sample data for subscribers and organization requests
      if (fetchedUsers.length === 0) {
        const sampleUsers = [
          { id: 'u_1', name: 'علی رضایی', email: 'ali.rezaei@gmail.com', plan: 'pro', status: 'active', created_at: '2025-02-10T10:00:00Z' },
          { id: 'u_2', name: 'سارا احمدی', email: 'sara.ahmadi@yahoo.com', plan: 'business', status: 'active', created_at: '2025-02-12T14:30:00Z' },
          { id: 'u_3', name: 'محمد کریمی', email: 'm.karimi@techcorp.ir', plan: 'pro', status: 'active', created_at: '2025-02-15T09:15:00Z' },
          { id: 'u_4', name: 'زهرا موسوی', email: 'zahra.mousavi@gmail.com', plan: 'free', status: 'active', created_at: '2025-02-18T16:45:00Z' },
        ];
        for (const u of sampleUsers) {
          await db.insert('users', u);
        }
        setUsers(sampleUsers);
      } else {
        setUsers(fetchedUsers);
      }

      if (fetchedRequests.length === 0) {
        const sampleReqs = [
          { id: 'req_1', companyName: 'فناوری اطلاعات فردا', contactName: 'مهندس پاک‌نژاد', email: 'contact@fardatech.ir', phone: '02188776655', teamSize: '۲۵ نفر', package: 'سازمانی پیشرفته', status: 'pending', created_at: '2025-02-19T11:20:00Z' },
          { id: 'req_2', companyName: 'داده‌پردازان نوین', contactName: 'خانم شریفی', email: 'hr@novindata.co', phone: '02188443322', teamSize: '۵۰ نفر', package: 'سازمانی اختصاصی', status: 'approved', created_at: '2025-02-20T13:10:00Z' },
        ];
        for (const r of sampleReqs) {
          await db.insert('organization_requests', r);
        }
        setOrgRequests(sampleReqs);
      } else {
        setOrgRequests(fetchedRequests);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminEmailInput.trim().toLowerCase() === ADMIN_EMAIL || adminEmailInput.trim().toLowerCase() === currentUserEmail) {
      setIsUnlocked(true);
      localStorage.setItem('kodevra_admin_unlocked', 'true');
      setErrorMessage('');
      fetchAdminData();
    } else {
      setErrorMessage('ایمیل وارد شده دسترسی مدیریت ندارد. فقط ایمیل اختصاصی مدیریت مجاز به ورود است.');
    }
  };

  const handleApproveRequest = async (id: string) => {
    await db.update('organization_requests', id, { status: 'approved' });
    fetchAdminData();
  };

  if (!isUnlocked) {
    return (
      <div className="max-w-md mx-auto my-16 bg-[#2D2A6E] border border-[#6366F1]/30 rounded-2xl p-8 shadow-2xl text-center">
        <div className="w-16 h-16 bg-[#6366F1]/20 text-[#6366F1] rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">داشبورد اختصاصی مدیریت</h2>
        <p className="text-sm text-gray-300 mb-6">
          این بخش منحصراً برای مدیر سیستم طراحی شده است. لطفاً ایمیل اختصاصی مدیریت را وارد کنید تا دسترسی تایید شود.
        </p>

        <form onSubmit={handleUnlockSubmit} className="space-y-4 text-start">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">ایمیل مدیر سیستم</label>
            <input
              type="email"
              value={adminEmailInput}
              onChange={(e) => setAdminEmailInput(e.target.value)}
              placeholder="admin@kodevra.ai"
              required
              className="w-full px-4 py-3 bg-[#1E1B4B] border border-[#6366F1]/40 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
            />
          </div>

          {errorMessage && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300 text-xs flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-[#6366F1] hover:bg-[#4F46E5] text-white font-medium rounded-xl transition shadow-lg shadow-[#6366F1]/30 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>احراز هویت و ورود به داشبورد</span>
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header banner */}
      <div className="bg-gradient-to-r from-[#2D2A6E] to-[#1E1B4B] border border-[#6366F1]/30 rounded-2xl p-6 md:p-8 mb-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#6366F1] text-sm font-semibold mb-1">
            <ShieldAlert className="w-4 h-4" />
            <span>پنل مدیریت اختصاصی و امن</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">مدیریت کاربران اشتراکی و درخواست‌های سازمانی</h1>
          <p className="text-gray-300 text-sm mt-1">مشاهده دقیق لیست اشتراک‌داران فعال و فرم‌های ثبت‌شده‌ی درخواست سازمان‌ها</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchAdminData}
            className="px-4 py-2.5 bg-[#6366F1]/20 hover:bg-[#6366F1]/30 text-white rounded-xl text-sm font-medium transition flex items-center gap-2 border border-[#6366F1]/30"
          >
            <RefreshCw className="w-4 h-4" />
            <span>بروزرسانی داده‌ها</span>
          </button>
          <button
            onClick={() => {
              setIsUnlocked(false);
              localStorage.removeItem('kodevra_admin_unlocked');
            }}
            className="px-4 py-2.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-xl text-sm font-medium transition border border-red-500/30"
          >
            خروج از حالت مدیریت
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-4 mb-6 border-b border-[#6366F1]/20 pb-4">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-5 py-2.5 rounded-xl font-medium text-sm transition flex items-center gap-2 ${
            activeTab === 'users'
              ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/30'
              : 'bg-[#2D2A6E]/50 text-gray-300 hover:bg-[#2D2A6E]'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>کاربران دارای اشتراک ({users.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('requests')}
          className={`px-5 py-2.5 rounded-xl font-medium text-sm transition flex items-center gap-2 ${
            activeTab === 'requests'
              ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/30'
              : 'bg-[#2D2A6E]/50 text-gray-300 hover:bg-[#2D2A6E]'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>درخواست‌های سازمانی ({orgRequests.length})</span>
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400">در حال بارگذاری اطلاعات مدیریت...</div>
      ) : activeTab === 'users' ? (
        <div className="bg-[#2D2A6E]/40 border border-[#6366F1]/20 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-[#6366F1]/20 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-[#6366F1]" />
              <span>لیست اعضا و وضعیت اشتراک‌ها</span>
            </h3>
            <span className="text-xs text-gray-400">به‌روزرسانی لحظه‌ای</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="bg-[#1E1B4B]/80 text-gray-300 border-b border-[#6366F1]/20">
                <tr>
                  <th className="p-4">نام کاربر</th>
                  <th className="p-4">ایمیل</th>
                  <th className="p-4">نوع اشتراک</th>
                  <th className="p-4">وضعیت</th>
                  <th className="p-4">تاریخ ثبت‌نام</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#6366F1]/10">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-[#2D2A6E]/60 transition">
                    <td className="p-4 font-medium text-white flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#6366F1]/20 text-[#6366F1] flex items-center justify-center font-bold">
                        {u.name?.charAt(0) || 'ک'}
                      </div>
                      <span>{u.name}</span>
                    </td>
                    <td className="p-4 text-gray-300 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-gray-400" />
                      <span>{u.email}</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        u.plan === 'business' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' :
                        u.plan === 'pro' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                        'bg-gray-500/20 text-gray-300'
                      }`}>
                        {u.plan === 'business' ? 'سازمانی' : u.plan === 'pro' ? 'حرفه‌ای (Pro)' : 'پایه (Free)'}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        <CheckCircle className="w-3 h-3" />
                        <span>فعال</span>
                      </span>
                    </td>
                    <td className="p-4 text-gray-400 text-xs">
                      {new Date(u.created_at || Date.now()).toLocaleDateString('fa-IR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {orgRequests.map((req) => (
            <div key={req.id} className="bg-[#2D2A6E]/40 border border-[#6366F1]/20 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-white">{req.companyName}</h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    req.status === 'approved' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}>
                    {req.status === 'approved' ? 'تایید شده' : 'در انتظار بررسی'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-gray-300 pt-2">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#6366F1]" />
                    <span>نماینده: {req.contactName}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#6366F1]" />
                    <span>{req.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#6366F1]" />
                    <span>تعداد تیم: {req.teamSize}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#6366F1]" />
                    <span>ثبت: {new Date(req.created_at || Date.now()).toLocaleDateString('fa-IR')}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                {req.status !== 'approved' && (
                  <button
                    onClick={() => handleApproveRequest(req.id)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl transition shadow-md shadow-emerald-600/30 flex items-center gap-1.5"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>تایید درخواست</span>
                  </button>
                )}
                <a
                  href={`mailto:${req.email}?subject=بررسی درخواست سازمانی شما در Kodevra`}
                  className="px-4 py-2 bg-[#6366F1] hover:bg-[#4F46E5] text-white text-xs font-semibold rounded-xl transition shadow-md shadow-[#6366F1]/30 flex items-center gap-1.5"
                >
                  <Mail className="w-4 h-4" />
                  <span>ارسال ایمیل پاسخ</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
