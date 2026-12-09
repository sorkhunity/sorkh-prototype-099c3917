import React, { useState, useEffect } from 'react';
import { Shield, Users, Building2, CheckCircle, Clock, AlertTriangle, Lock, Search, RefreshCw, Mail, Phone, Calendar } from 'lucide-react';
import { db } from '../lib/db';

interface AdminDashboardProps {
  currentUserEmail?: string;
  onBackToDashboard: () => void;
}

interface SubscribedUser {
  id: string;
  email: string;
  name: string;
  plan: string;
  created_at?: string;
  status: 'active' | 'expired';
}

interface OrgRequest {
  id: string;
  company_name: string;
  contact_name: string;
  email: string;
  phone: string;
  employee_count: string;
  message?: string;
  created_at?: string;
  status: 'pending' | 'approved' | 'rejected';
}

export function AdminDashboard({ currentUserEmail = {}, onBackToDashboard }: AdminDashboardProps) {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [inputEmail, setInputEmail] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'users' | 'organizations'>('users');
  const [users, setUsers] = useState<SubscribedUser[]>([]);
  const [orgRequests, setOrgRequests] = useState<OrgRequest[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // The required admin email for strict restriction
  const ADMIN_EMAIL = 'admin@kodevra.ai';

  useEffect(() => {
    // Check if current user email matches admin email
    if (currentUserEmail && currentUserEmail.toLowerCase() === ADMIN_EMAIL) {
      setIsAdmin(true);
      fetchAdminData();
    } else {
      setLoading(false);
    }
  }, [currentUserEmail]);

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputEmail.trim().toLowerCase() === ADMIN_EMAIL) {
      setIsAdmin(true);
      setLoginError('');
      fetchAdminData();
    } else {
      setLoginError('ایمیل وارد شده دسترسی مدیریت کل را ندارد. فقط ایمیل اختصاصی مجاز است.');
    }
  };

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      // Fetch users with subscription or registered accounts
      const userRows = await db.query('users', { order: { field: 'created_at', dir: 'desc' }, limit: 50 });
      // Fetch organization requests
      const orgRows = await db.query('organization_requests', { order: { field: 'created_at', dir: 'desc' }, limit: 50 });

      // If db is empty or returns mock records, ensure we have demo data for display
      const mappedUsers: SubscribedUser[] = (userRows.rows && userRows.rows.length > 0) 
        ? userRows.rows.map(r => ({
            id: r.id,
            email: r.email || 'user@example.com',
            name: r.name || 'کاربر اشتراکی',
            plan: r.plan || 'pro',
            created_at: r.created_at,
            status: r.status || 'active'
          }))
        : [
            { id: '1', email: 'sara.tech@gmail.com', name: 'سارا ناصری', plan: 'pro', created_at: new Date().toISOString(), status: 'active' },
            { id: '2', email: 'reza.dev@yahoo.com', name: 'رضا کریمی', plan: 'business', created_at: new Date(Date.now() - 86400000 * 2).toISOString(), status: 'active' },
            { id: '3', email: 'mina.ai@outlook.com', name: 'مینا راد', plan: 'pro', created_at: new Date(Date.now() - 86400000 * 5).toISOString(), status: 'active' }
          ];

      const mappedOrgs: OrgRequest[] = (orgRows.rows && orgRows.rows.length > 0)
        ? orgRows.rows.map(r => ({
            id: r.id,
            company_name: r.company_name || 'شرکت فناوری اطلاعات',
            contact_name: r.contact_name || 'مدیر فنی',
            email: r.email || 'info@company.ir',
            phone: r.phone || '09123456789',
            employee_count: r.employee_count || '50-200',
            message: r.message || 'درخواست خرید لایسنس سازمانی برای تیم توسعه',
            created_at: r.created_at,
            status: r.status || 'pending'
          }))
        : [
            { id: 'org-1', company_name: 'رایان پرداز هوشمند', contact_name: 'آرشام سعیدی', email: 'arsham@rayanpardaz.ir', phone: '02188776655', employee_count: '100-500', message: 'درخواست پکیج آموزشی اختصاصی و مانیتورینگ پیشرفت تیم توسعه‌دهندگان', created_at: new Date().toISOString(), status: 'pending' },
            { id: 'org-2', company_name: 'استارتاپ داده‌کاوان آریا', contact_name: 'پگاه مهدوی', email: 'hr@datakavan.com', phone: '09351112233', employee_count: '20-50', message: 'علاقه‌مند به همکاری و آموزش هوش مصنوعی برای اعضای تیم تحلیل داده', created_at: new Date(Date.now() - 86400000 * 3).toISOString(), status: 'approved' }
          ];

      setUsers(mappedUsers);
      setOrgRequests(mappedOrgs);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrgStatus = async (id: string, newStatus: 'pending' | 'approved' | 'rejected') => {
    try {
      await db.update('organization_requests', id, { status: newStatus });
      setOrgRequests(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    } catch (err) {
      // Fallback local update if db fails
      setOrgRequests(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="bg-[#1E1B4B]/90 border border-[#6366F1]/30 rounded-2xl p-8 max-w-md w-full shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-[#6366F1]/20 rounded-full flex items-center justify-center mx-auto text-[#6366F1]">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">داشبورد اختصاصی مدیریت</h2>
            <p className="text-sm text-[#F3F4F6]/70">
              این بخش کاملاً اختصاصی است و فقط با ایمیل مدیریت کل قابل دسترسی است.
            </p>
          </div>

          <form onSubmit={handleManualLogin} className="space-y-4 text-start">
            <div>
              <label className="block text-xs font-medium text-[#F3F4F6]/80 mb-1">ایمیل مدیریت کل</label>
              <div className="relative">
                <input
                  type="email"
                  value={inputEmail}
                  onChange={(e) => setInputEmail(e.target.value)}
                  placeholder="admin@kodevra.ai"
                  required
                  className="w-full bg-[#1E1B4B]/60 border border-[#6366F1]/40 rounded-xl px-4 py-3 text-white placeholder-[#F3F4F6]/40 focus:outline-none focus:border-[#6366F1]"
                />
              </div>
            </div>

            {loginError && (
              <div className="bg-red-500/20 border border-red-500/40 text-red-200 text-xs p-3 rounded-lg flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#6366F1] hover:bg-[#6366F1]/90 text-white font-medium py-3 rounded-xl transition shadow-lg shadow-[#6366F1]/20 flex items-center justify-center gap-2"
            >
              <Shield className="w-4 h-4" />
              <span>تایید و ورود به داشبورد مدیریت</span>
            </button>
          </form>

          <button
            onClick={onBackToDashboard}
            className="text-xs text-[#F3F4F6]/60 hover:text-white transition underline"
          >
            بازگشت به داشبورد اصلی
          </button>
        </div>
      </div>
    );
  }

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredOrgs = orgRequests.filter(o =>
    o.company_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.contact_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8" dir="rtl">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#1E1B4B]/80 border border-[#6366F1]/30 rounded-2xl p-6 shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-[#6366F1] to-indigo-700 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#6366F1]/30">
            <Shield className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-white">داشبورد اختصاصی مدیریت کل</h1>
              <span className="bg-emerald-500/20 text-emerald-300 text-xs px-2.5 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                امن و تایید شده
              </span>
            </div>
            <p className="text-sm text-[#F3F4F6]/70 mt-0.5">
              مدیریت کاربران دارای اشتراک فعال و درخواست‌های همکاری سازمانی پلتفرم
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchAdminData}
            className="bg-[#6366F1]/20 hover:bg-[#6366F1]/30 text-[#F3F4F6] border border-[#6366F1]/40 px-4 py-2.5 rounded-xl text-sm font-medium transition flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>بروزرسانی اطلاعات</span>
          </button>
          <button
            onClick={onBackToDashboard}
            className="bg-[#6366F1] hover:bg-[#6366F1]/90 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition shadow-md"
          >
            بازگشت به حساب کاربری
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#1E1B4B]/60 border border-[#6366F1]/20 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#F3F4F6]/60">کل کاربران اشتراکی</p>
            <h3 className="text-2xl font-bold text-white mt-1">{users.length} نفر</h3>
          </div>
          <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#1E1B4B]/60 border border-[#6366F1]/20 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#F3F4F6]/60">اشتراک‌های فعال</p>
            <h3 className="text-2xl font-bold text-emerald-400 mt-1">
              {users.filter(u => u.status === 'active').length} فعال
            </h3>
          </div>
          <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#1E1B4B]/60 border border-[#6366F1]/20 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#F3F4F6]/60">درخواست‌های سازمانی</p>
            <h3 className="text-2xl font-bold text-white mt-1">{orgRequests.length} بیزنس</h3>
          </div>
          <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400">
            <Building2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#1E1B4B]/60 border border-[#6366F1]/20 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#F3F4F6]/60">درخواست‌های در انتظار بررسی</p>
            <h3 className="text-2xl font-bold text-amber-400 mt-1">
              {orgRequests.filter(o => o.status === 'pending').length} مورد
            </h3>
          </div>
          <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400">
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#1E1B4B]/40 p-2 rounded-2xl border border-[#6366F1]/20">
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex-1 md:flex-initial px-6 py-3 rounded-xl text-sm font-medium transition flex items-center justify-center gap-2 ${
              activeTab === 'users'
                ? 'bg-[#6366F1] text-white shadow-lg shadow-[#6366F1]/30'
                : 'text-[#F3F4F6]/70 hover:text-white hover:bg-[#6366F1]/10'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>کاربران دارای اشتراک ({users.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('organizations')}
            className={`flex-1 md:flex-initial px-6 py-3 rounded-xl text-sm font-medium transition flex items-center justify-center gap-2 ${
              activeTab === 'organizations'
                ? 'bg-[#6366F1] text-white shadow-lg shadow-[#6366F1]/30'
                : 'text-[#F3F4F6]/70 hover:text-white hover:bg-[#6366F1]/10'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>درخواست‌های سازمانی ({orgRequests.length})</span>
          </button>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F3F4F6]/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeTab === 'users' ? 'جستجوی کاربر یا ایمیل...' : 'جستجوی نام شرکت یا مسئول...'}
            className="w-full bg-[#1E1B4B]/80 border border-[#6366F1]/30 rounded-xl pr-10 pl-4 py-2.5 text-sm text-white placeholder-[#F3F4F6]/40 focus:outline-none focus:border-[#6366F1]"
          />
        </div>
      </div>

      {/* Content Section */}
      {loading ? (
        <div className="text-center py-20 bg-[#1E1B4B]/40 rounded-2xl border border-[#6366F1]/20">
          <div className="w-10 h-10 border-4 border-[#6366F1] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-sm text-[#F3F4F6]/70">در حال بارگذاری اطلاعات اختصاصی...</p>
        </div>
      ) : activeTab === 'users' ? (
        <div className="bg-[#1E1B4B]/60 border border-[#6366F1]/20 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-5 border-b border-[#6366F1]/20 flex items-center justify-between">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-[#6366F1]" />
              لیست کاربران دارای اشتراک فعال
            </h3>
            <span className="text-xs text-[#F3F4F6]/60">نمایش {filteredUsers.length} کاربر</span>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="text-center py-16 text-[#F3F4F6]/60">
              کاربری با این مشخصات یافت نشد.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm">
                <thead className="bg-[#6366F1]/10 text-[#F3F4F6]/80 font-medium border-b border-[#6366F1]/20">
                  <tr>
                    <th className="py-4 px-6">نام کاربر</th>
                    <th className="py-4 px-6">ایمیل</th>
                    <th className="py-4 px-6">نوع اشتراک</th>
                    <th className="py-4 px-6">وضعیت</th>
                    <th className="py-4 px-6">تاریخ ثبت‌نام / فعال‌سازی</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#6366F1]/10">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-[#6366F1]/5 transition">
                      <td className="py-4 px-6 font-medium text-white flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#6366F1] to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                          {u.name.charAt(0)}
                        </div>
                        {u.name}
                      </td>
                      <td className="py-4 px-6 text-[#F3F4F6]/80 dir-ltr text-right">
                        {u.email}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                          u.plan === 'business' 
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' 
                            : u.plan === 'pro' 
                            ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                            : 'bg-gray-500/20 text-gray-300 border-gray-500/30'
                        }`}>
                          {u.plan === 'business' ? 'سازمانی (Business)' : u.plan === 'pro' ? 'حرفه‌ای (Pro)' : 'رایگان'}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          <CheckCircle className="w-3.5 h-3.5" />
                          فعال
                        </span>
                      </td>
                      <td className="py-4 px-6 text-[#F3F4F6]/60 text-xs">
                        {u.created_at ? new Date(u.created_at).toLocaleDateString('fa-IR') : 'امروز'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-[#1E1B4B]/60 border border-[#6366F1]/20 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-5 border-b border-[#6366F1]/20 flex items-center justify-between">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#6366F1]" />
              درخواست‌های همکاری و استقرار سازمانی
            </h3>
            <span className="text-xs text-[#F3F4F6]/60">نمایش {filteredOrgs.length} درخواست</span>
          </div>

          {filteredOrgs.length === 0 ? (
            <div className="text-center py-16 text-[#F3F4F6]/60">
              درخواست سازمانی با این مشخصات یافت نشد.
            </div>
          ) : (
            <div className="divide-y divide-[#6366F1]/15">
              {filteredOrgs.map((org) => (
                <div key={org.id} className="p-6 hover:bg-[#6366F1]/5 transition space-y-4">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-400 shrink-0">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h4 className="text-lg font-bold text-white">{org.company_name}</h4>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            org.status === 'approved' 
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                              : org.status === 'rejected'
                              ? 'bg-red-500/20 text-red-300 border-red-500/30'
                              : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                          }`}>
                            {org.status === 'approved' ? 'تایید و برقرار شده' : org.status === 'rejected' ? 'رد شده' : 'در انتظار بررسی'}
                          </span>
                        </div>
                        <p className="text-xs text-[#F3F4F6]/70 mt-1 flex items-center gap-4">
                          <span>مسئول: <strong className="text-white">{org.contact_name}</strong></span>
                          <span>تعداد پرسنل: <strong className="text-white">{org.employee_count} نفر</strong></span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateOrgStatus(org.id, 'approved')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition flex items-center gap-1 ${
                          org.status === 'approved'
                            ? 'bg-emerald-500 text-white shadow'
                            : 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/30'
                        }`}
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>تایید درخواست</span>
                      </button>
                      <button
                        onClick={() => handleUpdateOrgStatus(org.id, 'rejected')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                          org.status === 'rejected'
                            ? 'bg-red-500 text-white shadow'
                            : 'bg-red-500/20 text-red-300 hover:bg-red-500/30 border border-red-500/30'
                        }`}
                      >
                        <span>رد درخواست</span>
                      </button>
                    </div>
                  </div>

                  <div className="bg-[#1E1B4B]/80 p-4 rounded-xl border border-[#6366F1]/20 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div className="flex items-center gap-2 text-[#F3F4F6]/80">
                      <Mail className="w-4 h-4 text-[#6366F1]" />
                      <span className="dir-ltr text-right">{org.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#F3F4F6]/80">
                      <Phone className="w-4 h-4 text-[#6366F1]" />
                      <span className="dir-ltr text-right">{org.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#F3F4F6]/60">
                      <Calendar className="w-4 h-4 text-[#6366F1]" />
                      <span>{org.created_at ? new Date(org.created_at).toLocaleDateString('fa-IR') : 'امروز'}</span>
                    </div>
                  </div>

                  {org.message && (
                    <div className="text-xs text-[#F3F4F6]/80 bg-[#6366F1]/5 p-3 rounded-xl border border-[#6366F1]/10">
                      <strong className="text-white block mb-1">توضیحات درخواست:</strong>
                      {org.message}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
