import React, { useState } from 'react';
import { X, User, Mail, Lock, Sparkles, LogIn, UserPlus } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
}

export function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password || (isRegister && !name)) {
      setError('لطفاً تمام فیلدها را به دقت پر کنید.');
      return;
    }

    // Create or login user session
    const usersKey = 'kodevra_custom_users';
    const rawUsers = localStorage.getItem(usersKey);
    let users = rawUsers ? JSON.parse(rawUsers) : [];

    if (isRegister) {
      // Check if email exists
      if (users.some((u: any) => u.email === email)) {
        setError('این ایمیل قبلاً ثبت‌نام کرده است. لطفاً وارد شوید.');
        return;
      }
      const newUser = {
        id: 'user_' + Math.random().toString(36).substring(2, 9),
        name: name.trim(),
        email: email.trim(),
        age: 22,
        roleTitle: 'برنامه‌نویس تازه‌کار',
        goal: 'یادگیری حرفه‌ای و ورود به بازار کار',
        painPoint: 'نیاز به مسیر دقیق و تمرین عملی',
        avatar: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
        activeCourseId: 'c1',
        progressPercent: 5,
        streakDays: 1,
      };
      users.push({ ...newUser, password });
      localStorage.setItem(usersKey, JSON.stringify(users));
      onLoginSuccess?.(newUser);
      onClose?.();
    } else {
      // Login check
      const found = users.find((u: any) => u.email === email && u.password === password);
      if (!found) {
        // If not found in custom registered, allow demo login or create session
        const demoUser: Persona = {
          id: 'custom_user_' + Math.random().toString(36).substring(2, 6),
          name: email.split('@')[0] || 'کاربر گرامی',
          age: 25,
          roleTitle: 'توسعه‌دهنده نرم‌افزار',
          goal: 'ارتقای مهارت برنامه‌نویسی',
          painPoint: 'یادگیری سریع و کاربردی',
          avatar: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
          activeCourseId: 'c1',
          progressPercent: 12,
          streakDays: 3,
        };
        onLoginSuccess?.(demoUser);
        onClose?.();
      } else {
        const loggedInUser: Persona = {
          id: found.id,
          name: found.name,
          age: found.age || 25,
          roleTitle: found.roleTitle || 'برنامه‌نویس',
          goal: found.goal || 'یادگیری تخصصی',
          painPoint: found.painPoint || 'تسلط بر کدنویسی',
          avatar: found.avatar || '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
          activeCourseId: found.activeCourseId || 'c1',
          progressPercent: found.progressPercent || 10,
          streakDays: found.streakDays || 2,
        };
        onLoginSuccess?.(loggedInUser);
        onClose?.();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="absolute inset-0" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-[#1E1B4B] border border-[#6366F1]/50 rounded-3xl shadow-2xl p-6 sm:p-8 z-10 text-white overflow-hidden">
        {/* Background glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#6366F1]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center shadow-lg shadow-[#6366F1]/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{isRegister ? 'ساخت حساب کاربری' : 'ورود به حساب کاربری'}</h3>
              <p className="text-xs text-[#F3F4F6]/70">به پلتفرم هوشمند kodevra.ai خوش آمدید</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#F3F4F6]/70 hover:text-white hover:bg-[#6366F1]/20 transition-colors"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs text-right">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs font-medium text-[#F3F4F6]/80 mb-1 text-right">نام و نام خانوادگی</label>
              <div className="relative">
                <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[#6366F1]">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: سara احمدی"
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-[#1E1B4B] border border-[#6366F1]/40 text-white placeholder-[#F3F4F6]/40 text-sm focus:outline-none focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] text-right"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#F3F4F6]/80 mb-1 text-right">ایمیل</label>
            <div className="relative">
              <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[#6366F1]">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-[#1E1B4B] border border-[#6366F1]/40 text-white placeholder-[#F3F4F6]/40 text-sm focus:outline-none focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] text-right"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#F3F4F6]/80 mb-1 text-right">رمز عبور</label>
            <div className="relative">
              <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[#6366F1]">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-[#1E1B4B] border border-[#6366F1]/40 text-white placeholder-[#F3F4F6]/40 text-sm focus:outline-none focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] text-right"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#6366F1] hover:bg-[#6366F1]/90 text-white font-bold text-sm shadow-lg shadow-[#6366F1]/30 transition-all flex items-center justify-center gap-2 mt-2"
          >
            {isRegister ? (
              <>
                <UserPlus className="w-4 h-4" />
                ساخت حساب کاربری اختصاصی
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                ورود به حساب کاربری
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#6366F1]/30 text-center">
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            className="text-xs text-[#F3F4F6]/80 hover:text-white transition-colors underline"
          >
            {isRegister ? 'قبلاً حساب ساخته‌اید؟ وارد شوید' : 'حساب کاربری ندارید؟ همین حالا ثبت‌نام کنید'}
          </button>
        </div>
      </div>
    </div>
  );
}
