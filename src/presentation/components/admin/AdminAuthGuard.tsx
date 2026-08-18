'use client';

import React, { useState, useEffect } from 'react';
import { Lock, KeyRound, ArrowRight, ShieldCheck, LogOut } from 'lucide-react';

const SECRET_ADMIN_KEY = 'tutto2026';
const AUTH_STORAGE_KEY = 'tuttogusto_admin_auth';

interface AdminAuthGuardProps {
  children: React.ReactNode;
}

export const AdminAuthGuard: React.FC<AdminAuthGuardProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [inputKey, setInputKey] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [checking, setChecking] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const urlParams = new URLSearchParams(window.location.search);
      const keyParam = urlParams.get('key');

      if (keyParam === SECRET_ADMIN_KEY) {
        localStorage.setItem(AUTH_STORAGE_KEY, 'true');
        setIsAuthenticated(true);
        setChecking(false);
        return;
      }

      const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
      if (storedAuth === 'true') {
        setIsAuthenticated(true);
      }
      setChecking(false);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputKey.trim() === SECRET_ADMIN_KEY) {
      localStorage.setItem(AUTH_STORAGE_KEY, 'true');
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Неверный ключ доступа. Попробуйте еще раз.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setIsAuthenticated(false);
  };

  if (checking) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-[#847163] text-xs">
        Проверка доступа...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white p-8 rounded-3xl border border-[#EADBCA] max-w-md w-full space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-[#C3532C]/10 pointer-events-none">
            <Lock className="w-32 h-32 -mr-8 -mt-8" />
          </div>

          <div className="space-y-2 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-[#FBECE6] border border-[#C3532C]/25 flex items-center justify-center text-[#C3532C]">
              <KeyRound className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-[#261A12]">Доступ ограничен</h2>
            <p className="text-xs text-[#5A4537]">
              Вход в Панель управления «Туттогусто» защищен секретным ключом.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 relative z-10">
            <div>
              <label className="block text-xs font-bold text-[#5A4537] mb-1.5">
                Секретный ключ доступа
              </label>
              <input
                type="password"
                required
                value={inputKey}
                onChange={(e) => {
                  setInputKey(e.target.value);
                  setError('');
                }}
                placeholder="Введите ключ доступа..."
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#EADBCA] rounded-xl text-[#261A12] text-sm placeholder-[#847163] focus:outline-none focus:border-[#C3532C] transition-all"
              />
              {error && <p className="text-xs text-red-500 mt-2 font-medium">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 btn-gold-shimmer text-white font-extrabold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Войти в систему</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Top Admin Security Status & Logout Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-white rounded-xl border border-[#EADBCA] text-xs shadow-sm">
        <div className="flex items-center gap-2 text-emerald-600 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Авторизован админ-доступ (Туттогусто)</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-[#847163] hover:text-red-500 transition-colors font-bold text-xs cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Выйти</span>
        </button>
      </div>

      {children}
    </div>
  );
};
