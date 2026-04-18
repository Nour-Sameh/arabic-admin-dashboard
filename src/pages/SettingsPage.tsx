import { useState } from 'react';
import { Card, Button, Input, Select } from '../components/ui';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';

export function SettingsPage() {
  const { isDark, toggleTheme } = useTheme();
  const { user, hasPermission } = useAuth();

  const [saved, setSaved] = useState(false);
  const [siteName, setSiteName] = useState('لوحة التحكم الإدارية');
  const [lang, setLang] = useState('ar');
  const [timezone, setTimezone] = useState('Asia/Riyadh');
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifPush, setNotifPush] = useState(true);
  const [notifOrders, setNotifOrders] = useState(true);
  const [notifUsers, setNotifUsers] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const Toggle = ({ checked, onChange, disabled }: { checked: boolean; onChange: () => void; disabled?: boolean }) => (
    <button
      onClick={!disabled ? onChange : undefined}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${checked ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-600'} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${checked ? 'right-1' : 'right-6'}`} />
    </button>
  );

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">الإعدادات</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">ضبط تفضيلات النظام والحساب</p>
      </div>

      {saved && (
        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400 rounded-xl px-4 py-3 text-sm font-medium animate-fade-in">
          ✅ تم حفظ الإعدادات بنجاح
        </div>
      )}

      {/* General Settings */}
      <Card title="الإعدادات العامة">
        <div className="p-5 space-y-5">
          <Input
            label="اسم النظام"
            value={siteName}
            onChange={e => setSiteName(e.target.value)}
            disabled={!hasPermission('admin')}
          />
          <div className="grid grid-cols-2 gap-4">
            <Select label="اللغة" value={lang} onChange={e => setLang(e.target.value)} disabled={!hasPermission('admin')}>
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </Select>
            <Select label="المنطقة الزمنية" value={timezone} onChange={e => setTimezone(e.target.value)} disabled={!hasPermission('admin')}>
              <option value="Asia/Riyadh">الرياض (GMT+3)</option>
              <option value="Asia/Dubai">دبي (GMT+4)</option>
              <option value="Africa/Cairo">القاهرة (GMT+2)</option>
              <option value="Asia/Beirut">بيروت (GMT+3)</option>
            </Select>
          </div>
        </div>
      </Card>

      {/* Appearance */}
      <Card title="المظهر">
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">الوضع الداكن</p>
              <p className="text-xs text-slate-400 mt-0.5">تبديل بين الوضع الفاتح والداكن</p>
            </div>
            <Toggle checked={isDark} onChange={toggleTheme} />
          </div>
          <div className="border-t border-slate-100 dark:border-slate-700 pt-4">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">لون النظام</p>
            <div className="flex gap-2">
              {['#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#f43f5e', '#8b5cf6'].map(color => (
                <button
                  key={color}
                  className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-700 shadow-sm hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card title="الإشعارات">
        <div className="p-5 space-y-4">
          {[
            { label: 'إشعارات البريد الإلكتروني', desc: 'استلام الإشعارات عبر البريد', checked: notifEmail, onChange: () => setNotifEmail(!notifEmail) },
            { label: 'الإشعارات الفورية', desc: 'إشعارات داخل التطبيق', checked: notifPush, onChange: () => setNotifPush(!notifPush) },
            { label: 'إشعارات الطلبات الجديدة', desc: 'عند استلام طلب جديد', checked: notifOrders, onChange: () => setNotifOrders(!notifOrders) },
            { label: 'إشعارات المستخدمين الجدد', desc: 'عند انضمام مستخدم جديد', checked: notifUsers, onChange: () => setNotifUsers(!notifUsers) },
          ].map(setting => (
            <div key={setting.label} className="flex items-center justify-between py-1">
              <div>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{setting.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{setting.desc}</p>
              </div>
              <Toggle checked={setting.checked} onChange={setting.onChange} />
            </div>
          ))}
        </div>
      </Card>

      {/* Security */}
      <Card title="الأمان">
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-700">
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">المصادقة الثنائية</p>
              <p className="text-xs text-slate-400">حماية إضافية لحسابك</p>
            </div>
            <Button variant="outline" size="sm">تفعيل</Button>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">جلسات النشاط</p>
              <p className="text-xs text-slate-400">3 جلسات نشطة حالياً</p>
            </div>
            <Button variant="outline" size="sm">إدارة</Button>
          </div>
        </div>
      </Card>

      {/* Role Info */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-xl p-4">
        <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">
          🔐 دورك الحالي: <strong>{user?.role === 'admin' ? 'مدير النظام' : user?.role === 'editor' ? 'محرر' : 'مشاهد'}</strong>
        </p>
        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
          {user?.role === 'admin' ? 'لديك صلاحيات كاملة على النظام' : user?.role === 'editor' ? 'يمكنك التعديل لكن لا تستطيع الحذف' : 'صلاحيات عرض فقط'}
        </p>
      </div>

      <div className="flex gap-3">
        <Button onClick={handleSave} disabled={!hasPermission('editor')}>حفظ الإعدادات</Button>
        <Button variant="secondary">استعادة الافتراضيات</Button>
      </div>
    </div>
  );
}
