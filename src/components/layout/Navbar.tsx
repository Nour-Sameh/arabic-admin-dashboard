import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import type { Notification } from '../../types';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';
import { Avatar, Badge } from '../ui';

const TYPE_BADGE: Record<string, 'info' | 'success' | 'warning' | 'danger'> = {
  info: 'info', success: 'success', warning: 'warning', error: 'danger',
};

interface NavbarProps {
  onMobileMenuOpen: () => void;
}

export function Navbar({ onMobileMenuOpen }: NavbarProps) {
  const { toggleTheme, isDark } = useTheme();
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [showNotifs, setShowNotifs] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  const notifsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifsRef.current && !notifsRef.current.contains(e.target as Node)) setShowNotifs(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setShowProfile(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const markAllRead = () => setNotifications(ns => ns.map(n => ({ ...n, isRead: true })));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search) navigate(`/users?search=${search}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
      <div className="flex items-center gap-3 h-16 px-4">
        {/* Mobile menu button */}
        <button
          onClick={onMobileMenuOpen}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          ☰
        </button>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md">
          <div className="relative">
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="البحث في المستخدمين، الطلبات..."
              className="w-full pr-9 pl-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            />
          </div>
        </form>

        <div className="flex items-center gap-2 mr-auto">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700 transition-colors text-lg"
            title={isDark ? 'الوضع الفاتح' : 'الوضع الداكن'}
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifsRef}>
            <button
              onClick={() => { setShowNotifs(!showNotifs); setShowProfile(false); }}
              className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700 transition-colors text-lg"
            >
              🔔
              {unreadCount > 0 && (
                <span className="absolute top-1 left-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifs && (
              <div className="absolute left-0 top-12 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50 animate-fade-in">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                  <h3 className="font-semibold text-slate-900 dark:text-white text-sm">الإشعارات ({unreadCount} غير مقروء)</h3>
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} className="text-xs text-primary-600 dark:text-primary-400 hover:underline">تحديد الكل كمقروء</button>
                  )}
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map(n => (
                    <div key={n.id} className={clsx('flex gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer border-b border-slate-100 dark:border-slate-700/50 last:border-0', !n.isRead && 'bg-primary-50 dark:bg-primary-900/10')}>
                      {!n.isRead && <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 shrink-0" />}
                      <div className={!n.isRead ? '' : 'mr-2'}>
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{n.title}</p>
                          <Badge variant={TYPE_BADGE[n.type]} className="text-[10px]">{n.type === 'error' ? 'خطأ' : n.type === 'warning' ? 'تحذير' : n.type === 'success' ? 'نجاح' : 'معلومة'}</Badge>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{n.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => { setShowProfile(!showProfile); setShowNotifs(false); }}
              className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              {user && <Avatar initials={user.avatar} size="sm" id={user.id} />}
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-tight">{user?.name}</p>
                <p className="text-xs text-slate-400">{user?.email}</p>
              </div>
              <span className="text-slate-400 text-xs hidden sm:block">▼</span>
            </button>

            {showProfile && (
              <div className="absolute left-0 top-12 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50 animate-fade-in">
                <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                  <p className="text-sm font-medium text-slate-800 dark:text-white">{user?.name}</p>
                  <p className="text-xs text-slate-400">{user?.role === 'admin' ? 'مدير النظام' : user?.role === 'editor' ? 'محرر' : 'مشاهد'}</p>
                </div>
                <div className="py-1">
                  {(['admin', 'editor', 'viewer'] as const).map(role => (
                    <button key={role} onClick={() => { login(role); setShowProfile(false); }}
                      className={clsx('w-full text-right px-4 py-2 text-sm transition-colors', user?.role === role ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700')}>
                      تبديل إلى: {role === 'admin' ? 'مدير' : role === 'editor' ? 'محرر' : 'مشاهد'}
                    </button>
                  ))}
                  <div className="border-t border-slate-200 dark:border-slate-700 mt-1 pt-1">
                    <button onClick={() => { navigate('/profile'); setShowProfile(false); }} className="w-full text-right px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">الملف الشخصي</button>
                    <button onClick={logout} className="w-full text-right px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">تسجيل الخروج</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
