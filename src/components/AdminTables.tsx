import React from 'react';
import { Building2, Users, Mail, Phone, Trash2 } from 'lucide-react';

export function AdminOrgTable({ orgRequests = [], onUpdateStatus }: { orgRequests: any[]; onUpdateStatus: (id: string, status: string) => void }) {
  return (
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
                        onClick={() => onUpdateStatus?.(req.id, 'approved')}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-500/30 transition"
                      >
                        تایید
                      </button>
                      <button
                        onClick={() => onUpdateStatus?.(req.id, 'rejected')}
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
  );
}

export function AdminUserTable({ users = [], subscriptions = [], onDeleteUser }: { users: any[]; subscriptions: any[]; onDeleteUser: (id: string) => void }) {
  return (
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
                          onClick={() => onDeleteUser?.(user.id)}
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
  );
}
