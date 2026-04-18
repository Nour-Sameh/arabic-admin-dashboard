import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { useAuth } from '../../contexts/AuthContext';

interface NavItem {
  path: string;
  label: string;
  icon: string;
  badge?: number;
  adminOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'لوحة التحكم', icon: '⊞' },
  { path: '/users', label: 'المستخدمون', icon: '👥' },
  { path: '/orders', label: 'الطلبات', icon: '📦', badge: 124 },
  { path: '/reports', label: 'التقارير', icon: '📊' },
  { path: '/activity', label: 'سجل النشاط', icon: '📋', adminOnly: true },
  { path: '/settings', label: 'الإعدادات', icon: '⚙️' },
  { path: '/profile', label: 'الملف الشخصي', icon: '👤' },
];

const ROLE_LABELS: Record<string, string> = { admin: 'مدير النظام', editor: 'محرر', viewer: 'مشاهد' };

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobile?: boolean;
  onClose?: () => void;
}

export function Sidebar({ collapsed, onToggle, mobile, onClose }: SidebarProps) {
  const { user, hasPermission } = useAuth();

  return (
    <aside
      className={clsx(
        'flex flex-col bg-slate-900 dark:bg-slate-950 text-white transition-all duration-300 ease-in-out',
        mobile
          ? 'fixed inset-y-0 right-0 z-50 shadow-2xl'
          : 'sticky top-0 h-screen shrink-0',
        collapsed && !mobile ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-700/50">
        <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center text-lg font-bold shrink-0">
          د
        </div>
        {(!collapsed || mobile) && (
          <div>
            <p className="font-bold text-sm leading-tight">لوحة التحكم</p>
            <p className="text-xs text-slate-400">الإصدار 2.0</p>
          </div>
        )}
        {mobile && (
          <button onClick={onClose} className="mr-auto p-1.5 rounded-lg text-slate-400 hover:bg-slate-700 transition-colors">✕</button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
        {(!collapsed || mobile) && (
          <p className="px-3 pb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">القائمة الرئيسية</p>
        )}
        {NAV_ITEMS.map(item => {
          if (item.adminOnly && !hasPermission('admin')) return null;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={mobile ? onClose : undefined}
              className={({ isActive }) => clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'text-slate-400 hover:bg-slate-700/60 hover:text-slate-100'
              )}
            >
              <span className="text-base shrink-0 w-5 text-center">{item.icon}</span>
              {(!collapsed || mobile) && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="bg-primary-500/20 text-primary-400 text-xs px-1.5 py-0.5 rounded-full font-semibold">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Info */}
      {user && (
        <div className={clsx(
          'border-t border-slate-700/50 p-3',
          collapsed && !mobile ? 'flex justify-center' : 'flex items-center gap-3'
        )}>
          <div className="w-9 h-9 bg-primary-600/20 rounded-full flex items-center justify-center text-sm font-semibold text-primary-400 shrink-0">
            {user.avatar}
          </div>
          {(!collapsed || mobile) && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-slate-400">{ROLE_LABELS[user.role]}</p>
            </div>
          )}
        </div>
      )}

      {/* Collapse Toggle (desktop only) */}
      {!mobile && (
        <button
          onClick={onToggle}
          className="w-full py-3 border-t border-slate-700/50 text-slate-400 hover:text-white hover:bg-slate-700/40 transition-colors text-sm"
        >
          {collapsed ? '→' : '← طي'}
        </button>
      )}
    </aside>
  );
}
