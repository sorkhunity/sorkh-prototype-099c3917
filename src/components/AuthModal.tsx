import React, { useState } from 'react';
import { X, User, Mail, Lock, Sparkles, LogIn, UserPlus } from 'lucide-react';
import { Persona } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (persona: Persona) => void;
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
      setError('لطفاً تمامی فیلدها را به دقت پر کنید.');
      return;
    }

    // Check existing users in localStorage or create new
    const usersKey = 'kodevra_custom_users';
    const existingUsers = JSON.parse(localStorage.getItem(usersKey) || '[]');

    if (isRegister) {
      const existingUser = existingUsers.find((u: any) => u.email === email);
      if (existingUser) {
        setError('این ایمیل قبلاً ثبت‌نام کرده است. لطفاً وارد شوید.');
        return;
      }

      const newUser = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        name: name.trim(),
        email: email.trim(),
        password,
        age: 24,
        roleTitle: 'برنامه‌نویس تازه‌کار',
        goal: 'یادگیری حرفه‌ای برنامه‌نویسی',
        painPoint: 'شروع مسیر یادگیری',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        activeCourseId: 'c1',
        progressPercent: 5,
        streakDays: 1,
      };

      existingUsers.push(newUser);
      localStorage.setItem(usersKey, JSON.stringify(existingUsers));
      localStorage.setItem('kodevra_current_user', JSON.stringify(newUser));
      onLoginSuccess?.(newUser);
      onClose?.();
    } else {
      const found = existingUsers.find((u: any) => u.email === email && u.password === password);
      if (!found) {
        // If not found in custom list, check if default demo user or create on the fly
        if (email === 'demo@kodevra.ai' || existingUsers.length === 0) {
          const demoUser: Persona = {
            id: 'ali',
            name: name || 'کاربر گرامی',
            age: 26,
            roleTitle: 'توسعه‌دهنده فرانت‌اند',
            goal: 'تسلط بر ری‌اکت و نکست',
            painPoint: 'مدیریت زمان یادگیری',
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
            activeCourseId: 'c1',
            progressPercent: 35,
            streakDays: 4,
          };
          localStorage.setItem('kodevra_current_user', JSON.stringify(demoUser));
          onLoginSuccess?.(demoUser);
          onClose?.();
          return;
        }
        setError('ایمیل یا رمز عبور اشتباه است.');
        return;
      }
      localStorage.setItem('kodevra_current_user', JSON.stringify(found));
      onLoginSuccess?.(found);
      onClose?.();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="absolute inset-0" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-[#1E1B4B] border border-[#6366F1]/40 rounded-3xl shadow-2xl p-6 sm:p-8 text-[#F3F4F6] z-10">
        <button
          onClick={onClose}
          className="absolute left-4 top-4 p-2 rounded-xl text-[#F3F4F6]/70 hover:text-white hover:bg-[#6366F1]/20 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-[#6366F1] to-[#1E1B4B] border border-[#6366F1] flex items-center justify-center mb-3 shadow-lg shadow-[#6366F1]/30">
            <Sparkles className="w-6 h-6 text-[#F3F4F6]" />
          </div>
          <h3 className="text-xl font-black text-white">
            {isRegister ? 'ساخت حساب کاربری جدید' : 'ورود به حساب کاربری'}
          </h3>
          <p className="text-xs text-[#F3F4F6]/70 mt-1">
            {isRegister ? 'اطلاعات خود را وارد کنید تا حساب اختصاصی شما ساخته شود' : 'به پلتفرم هوشمند kodevra.ai خوش آمدید'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs font-medium text-[#F3F4F6]/80 mb-1.5">نام و نام خانوادگی</label>
              <div className="relative">
                <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-[#6366F1]">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: سara رضایی"
                  className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#1E1B4B] border border-[#6366F1]/40 text-white placeholder-[#F3F4F6]/30 text-sm focus:outline-none focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#F3F4F6]/80 mb-1.5">آدرس ایمیل</label>
            <div className="relative">
              <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-[#6366F1]">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#1E1B4B] border border-[#6366F1]/40 text-white placeholder-[#F3F4F6]/30 text-sm focus:outline-none focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#F3F4F6]/80 mb-1.5">رمز عبور</label>
            <div className="relative">
              <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-[#6366F1]">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="حداقل ۶ کاراکتر"
                className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#1E1B4B] border border-[#6366F1]/40 text-white placeholder-[#F3F4F6]/30 text-sm focus:outline-none focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#6366F1] hover:bg-[#6366F1]/90 text-white font-bold text-sm shadow-lg shadow-[#6366F1]/30 transition-all flex items-center justify-center gap-2 mt-2"
          >
            {isRegister ? <UserPlus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
            {isRegister ? 'ثبت‌نام و ایجاد حساب شخصی' : 'ورود به حساب کاربری'}
          </button>
        </form>

        <div className="mt-6 text-center border-t border-[#6366F1]/30 pt-4">
          <button
            type="button"
            onClick={() => { setIsRegister(!isRegister); setError(''); }}
            className="text-xs text-[#F3F4F6]/70 hover:text-white transition-colors"
          >
            {isRegister ? 'حساب کاربری دارید؟ وارد شوید' : 'حساب ندارید؟ همین حالا ثبت‌نام کنید'}
          </button>
        </div>
      </div>
    </div>
  );
}
