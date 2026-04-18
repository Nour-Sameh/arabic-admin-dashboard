import { useState } from 'react';
import { Card, Badge, Button } from '../components/ui';
import { MOCK_ACTIVITY_LOGS } from '../data/mockData';
import { exportToCSV } from '../utils/exportCSV';

const ACTION_TYPES: Record<string, 'success' | 'info' | 'warning' | 'danger' | 'default'> = {
  'تسجيل دخول': 'success',
  'إضافة مستخدم': 'info',
  'تعديل منتج': 'info',
  'حذف طلب': 'danger',
  'تصدير بيانات': 'warning',
  'تغيير كلمة المرور': 'warning',
  'إضافة طلب': 'success',
  'تعديل الإعدادات': 'info',
  'إلغاء طلب': 'danger',
};

function formatTime(dateStr: string) {
  return new Intl.DateTimeFormat('ar-SA', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' }).format(new Date(dateStr));
}

export function ActivityPage() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? MOCK_ACTIVITY_LOGS : MOCK_ACTIVITY_LOGS.filter(log => {
    if (filter === 'auth') return log.action.includes('تسجيل');
    if (filter === 'edit') return log.action.includes('تعديل') || log.action.includes('إضافة');
    if (filter === 'delete') return log.action.includes('حذف') || log.action.includes('إلغاء');
    return true;
  });

  const handleExport = () => exportToCSV(
    MOCK_ACTIVITY_LOGS.map(l => ({ ...l } as Record<string, unknown>)),
    'سجل_النشاط',
    [
    { key: 'userName', label: 'المستخدم' },
    { key: 'action', label: 'الإجراء' },
    { key: 'target', label: 'الهدف' },
    { key: 'createdAt', label: 'الوقت' },
    { key: 'ip', label: 'عنوان IP' },
  ]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">سجل النشاط</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">تتبع جميع العمليات على النظام</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} icon={<span>📥</span>}>تصدير CSV</Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { value: 'all', label: 'الكل' },
          { value: 'auth', label: 'تسجيل الدخول' },
          { value: 'edit', label: 'التعديلات' },
          { value: 'delete', label: 'الحذف والإلغاء' },
        ].map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === f.value ? 'bg-primary-600 text-white shadow-sm' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <Card>
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {filtered.map((log, idx) => (
            <div key={log.id} className={`flex items-start gap-4 px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${idx === 0 ? 'rounded-t-xl' : ''}`}>
              {/* Timeline dot */}
              <div className="flex flex-col items-center mt-1 shrink-0">
                <div className={`w-2.5 h-2.5 rounded-full ${ACTION_TYPES[log.action] === 'danger' ? 'bg-red-500' : ACTION_TYPES[log.action] === 'success' ? 'bg-emerald-500' : ACTION_TYPES[log.action] === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`} />
                {idx < filtered.length - 1 && <div className="w-px flex-1 bg-slate-200 dark:bg-slate-700 mt-1" style={{ minHeight: 24 }} />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">{log.userName}</span>
                  <Badge variant={ACTION_TYPES[log.action] || 'default'} className="text-xs">{log.action}</Badge>
                  <span className="text-slate-500 dark:text-slate-400 text-sm">على</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300 text-sm">{log.target}</span>
                </div>
                <div className="flex items-center gap-4 mt-1.5">
                  <span className="text-xs text-slate-400 dark:text-slate-500">🕐 {formatTime(log.createdAt)}</span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">IP: {log.ip}</span>
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="py-12 text-center text-slate-400 dark:text-slate-500">لا توجد سجلات</div>
          )}
        </div>
      </Card>
    </div>
  );
}
