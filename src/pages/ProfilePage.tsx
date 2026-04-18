import { useState } from 'react';
import { Card, Button, Input, Avatar, Badge } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { MOCK_ACTIVITY_LOGS } from '../data/mockData';
import { formatCurrency } from '../utils/exportCSV';

const ROLE_LABELS: Record<string, string> = { admin: 'مدير النظام', editor: 'محرر', viewer: 'مشاهد' };

export function ProfilePage() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('+966501234567');
  const [bio, setBio] = useState('مدير نظام متخصص في إدارة المنصات الرقمية والتحليل البياني.');
  const [saved, setSaved] = useState(false);

  const userLogs = MOCK_ACTIVITY_LOGS.filter(l => l.userId === user?.id);

  const handleSave = () => {
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">الملف الشخصي</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">إدارة معلوماتك الشخصية</p>
      </div>

      {saved && (
        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400 rounded-xl px-4 py-3 text-sm font-medium animate-fade-in">
          ✅ تم تحديث الملف الشخصي بنجاح
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <div className="p-6 flex flex-col items-center text-center">
            <div className="relative mb-4">
              <Avatar initials={user?.avatar || '؟'} size="lg" id={user?.id} />
              <button className="absolute -bottom-1 -left-1 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white text-xs shadow-sm hover:bg-primary-700 transition-colors">✏️</button>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{user?.name}</h2>
            <p className="text-sm text-slate-400 mt-0.5">{user?.email}</p>
            <Badge variant="info" className="mt-2">{user?.role ? ROLE_LABELS[user.role] : ''}</Badge>

            <div className="mt-5 w-full space-y-2">
              {[
                { label: 'عدد الطلبات', value: '24' },
                { label: 'إجمالي الإنفاق', value: formatCurrency(15800) },
                { label: 'تاريخ الانضمام', value: 'يناير 2023' },
              ].map(item => (
                <div key={item.label} className="flex justify-between text-sm py-2 border-b border-slate-100 dark:border-slate-700 last:border-0">
                  <span className="text-slate-500 dark:text-slate-400">{item.label}</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Edit Info */}
        <Card className="lg:col-span-2" title="المعلومات الشخصية" action={
          <Button variant={editing ? 'secondary' : 'outline'} size="sm" onClick={() => setEditing(!editing)}>
            {editing ? 'إلغاء' : 'تعديل'}
          </Button>
        }>
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="الاسم الكامل" value={name} onChange={e => setName(e.target.value)} disabled={!editing} className="col-span-2 sm:col-span-1" />
              <Input label="البريد الإلكتروني" value={user?.email || ''} disabled className="col-span-2 sm:col-span-1" />
              <Input label="رقم الهاتف" value={phone} onChange={e => setPhone(e.target.value)} disabled={!editing} className="col-span-2 sm:col-span-1" />
              <Input label="الدور" value={user?.role ? ROLE_LABELS[user.role] : ''} disabled className="col-span-2 sm:col-span-1" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">نبذة شخصية</label>
              <textarea
                value={bio}
                onChange={e => setBio(e.target.value)}
                disabled={!editing}
                rows={3}
                className="w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white dark:bg-slate-700 text-slate-900 dark:text-white border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-60 disabled:cursor-not-allowed resize-none"
              />
            </div>
            {editing && (
              <div className="flex gap-3">
                <Button onClick={handleSave}>حفظ التغييرات</Button>
                <Button variant="secondary" onClick={() => setEditing(false)}>إلغاء</Button>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card title="آخر نشاطاتي">
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {userLogs.slice(0, 5).map(log => (
            <div key={log.id} className="flex items-center gap-4 px-5 py-3.5">
              <div className="w-2 h-2 bg-primary-500 rounded-full shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-medium">{log.action}</span> على <span className="text-primary-600 dark:text-primary-400">{log.target}</span>
                </p>
              </div>
              <span className="text-xs text-slate-400 whitespace-nowrap">
                {new Intl.DateTimeFormat('ar-SA', { hour: '2-digit', minute: '2-digit' }).format(new Date(log.createdAt))}
              </span>
            </div>
          ))}
          {userLogs.length === 0 && (
            <p className="px-5 py-8 text-center text-sm text-slate-400">لا توجد نشاطات مسجلة</p>
          )}
        </div>
      </Card>

      {/* Change Password */}
      <Card title="تغيير كلمة المرور">
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input label="كلمة المرور الحالية" type="password" placeholder="••••••••" />
            <Input label="كلمة المرور الجديدة" type="password" placeholder="••••••••" />
            <Input label="تأكيد كلمة المرور" type="password" placeholder="••••••••" />
          </div>
          <Button variant="outline">تحديث كلمة المرور</Button>
        </div>
      </Card>
    </div>
  );
}
