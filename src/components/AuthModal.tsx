import React, { useState } from 'react';
import { X, Mail, Lock, User, Sparkles } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (userName: string, email: string) => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [isSignup, setIsSignup] = useState<boolean>(false);
  const [name, setName] = useState<string>('رضا مهدوی');
  const [email, setEmail] = useState<string>('reza@example.com');
  const [password, setPassword] = useState<string>('••••••••');
  const [loading, setLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess?.(name.trim() || 'کاربر گرامی', email);
      onClose?.();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-md bg-[#6366F1] text-white rounded-2xl shadow-2xl overflow-hidden border border-white/20 p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 start-4 text-white/80 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="بستن"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/15 text-white mb-3 shadow-inner">
            <Sparkles className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold">
            {isSignup ? 'ثبت‌نام در kodevra.ai' : 'ورود به حساب کاربری'}
          </h3>
          <p className="text-sm text-white/80 mt-1">
            {isSignup ? 'مسیر یادگیری شخصی‌سازی شده خود را بسازید' : 'به داشبورد پیشرفت و مربی هوشمند خوش آمدید'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignup && (
            <div>
              <label className="block text-xs font-medium text-white/90 mb-1.5">نام و نام خانوادگی</label>
              <div className="relative">
                <span className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-white/70">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: سارا احمدی"
                  className="w-full ps-10 pe-4 py-3 bg-[#1E1B4B]/60 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-white/90 mb-1.5">ایمیل</label>
            <div className="relative">
              <span className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-white/70">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full ps-10 pe-4 py-3 bg-[#1E1B4B]/60 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-white/90 mb-1.5">رمز عبور</label>
            <div className="relative">
              <span className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-white/70">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full ps-10 pe-4 py-3 bg-[#1E1B4B]/60 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 bg-[#F3F4F6] text-[#1E1B4B] hover:bg-white font-bold rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 mt-2 disabled:opacity-70 text-sm"
          >
            {loading ? (
              <span className="inline-block w-5 h-5 border-2 border-[#1E1B4B] border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <span>{isSignup ? 'تکمیل ثبت‌نام و ورود' : 'ورود به داشبورد'}</span>
            )}
          </button>
        </form>

        <div className="text-center mt-6 pt-4 border-t border-white/10 text-xs">
          {isSignup ? (
            <p>
              حساب کاربری دارید؟{' '}
              <button
                type="button"
                onClick={() => setIsSignup(false)}
                className="font-bold underline hover:text-white ms-1"
              >
                وارد شوید
              </button>
            </p>
          ) : (
            <p>
              هنوز ثبت‌نام نکرده‌اید؟{' '}
              <button
                type="button"
                onClick={() => setIsSignup(true)}
                className="font-bold underline hover:text-white ms-1"
              >
                ثبت‌نام رایگان
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
