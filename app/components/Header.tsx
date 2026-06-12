'use client';

import Link from 'next/link';
import { Calendar, Users, Monitor, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-[#0A0F1C] border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-2xl">✓</span>
          </div>
          <div>
            <div className="text-2xl font-semibold text-white">СБР</div>
            <div className="text-xs text-gray-400 -mt-1">Сервис бронирования</div>
          </div>
        </div>

        <nav className="flex items-center gap-8 text-sm">
          <Link href="/" className="flex items-center gap-2 text-white hover:text-emerald-400 transition-colors">
            <Monitor size={18} />
            Аппаратура
          </Link>
          <Link href="/people" className="flex items-center gap-2 text-white hover:text-emerald-400 transition-colors">
            <Users size={18} />
            Люди
          </Link>
          <Link href="/spaces" className="flex items-center gap-2 text-white hover:text-emerald-400 transition-colors">
            <Calendar size={18} />
            Пространство
          </Link>
          <Link href="/profile" className="flex items-center gap-2 text-white hover:text-emerald-400 transition-colors">
            <User size={18} />
            Профиль
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button className="px-6 py-2 text-sm font-medium text-white hover:bg-white/10 rounded-xl transition-colors">
            Вход
          </button>
          <button className="px-6 py-2 text-sm font-medium bg-emerald-500 hover:bg-emerald-600 rounded-xl transition-colors">
            Регистрация
          </button>
        </div>
      </div>
    </header>
  );
}