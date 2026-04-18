import { useState, useMemo } from 'react';
import { Card, Badge, Button, Modal, Input, Select, Avatar, EmptyState } from '../components/ui';
import { DataTable } from '../components/tables/DataTable';
import type { Column } from '../components/tables/DataTable';
import type { User, Role, UserStatus } from '../types';
import { MOCK_USERS } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';
import { exportToCSV, formatCurrency, formatDate } from '../utils/exportCSV';

const ROLE_LABELS: Record<Role, string> = { admin: 'مدير', editor: 'محرر', viewer: 'مشاهد' };
const STATUS_LABELS: Record<UserStatus, string> = { active: 'نشط', inactive: 'غير نشط', suspended: 'موقوف' };
const ROLE_BADGE: Record<Role, 'info' | 'warning' | 'default'> = { admin: 'info', editor: 'warning', viewer: 'default' };
const STATUS_BADGE: Record<UserStatus, 'success' | 'default' | 'danger'> = { active: 'success', inactive: 'default', suspended: 'danger' };

type UserForm = {
  name: string; email: string; role: Role; status: UserStatus;
  phone: string; location: string; avatar: string;
  joinDate: string; lastActive: string; ordersCount: number; totalSpent: number;
};

const EMPTY_FORM: UserForm = {
  name: '', email: '', role: 'viewer', status: 'active',
  phone: '', location: '', avatar: '',
  joinDate: '', lastActive: '', ordersCount: 0, totalSpent: 0,
};

export function UsersPage() {
  const { hasPermission } = useAuth();

  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [filterRole, setFilterRole] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [deleteUser, setDeleteUser] = useState<User | null>(null);
  const [form, setForm] = useState<UserForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const filtered = useMemo(() => users.filter(u => {
    if (filterRole !== 'all' && u.role !== filterRole) return false;
    if (filterStatus !== 'all' && u.status !== filterStatus) return false;
    return true;
  }), [users, filterRole, filterStatus]);

  const columns: Column<User>[] = [
    {
      key: 'name', title: 'المستخدم', sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar initials={row.avatar} size="sm" id={row.id} />
          <div>
            <p className="font-medium text-slate-800 dark:text-slate-200 text-sm">{row.name}</p>
            <p className="text-xs text-slate-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'role', title: 'الدور', sortable: true, render: (row) => <Badge variant={ROLE_BADGE[row.role]}>{ROLE_LABELS[row.role]}</Badge> },
    { key: 'status', title: 'الحالة', sortable: true, render: (row) => <Badge variant={STATUS_BADGE[row.status]}>{STATUS_LABELS[row.status]}</Badge> },
    { key: 'location', title: 'الموقع', sortable: true, render: (row) => <span>{row.location}</span> },
    { key: 'ordersCount', title: 'الطلبات', sortable: true, render: (row) => <span className="font-semibold">{row.ordersCount}</span> },
    { key: 'totalSpent', title: 'إجمالي الإنفاق', sortable: true, render: (row) => <span className="font-semibold text-primary-600 dark:text-primary-400">{formatCurrency(row.totalSpent)}</span> },
    { key: 'joinDate', title: 'تاريخ الانضمام', sortable: true, render: (row) => <span className="text-slate-500 dark:text-slate-400 text-xs">{formatDate(row.joinDate)}</span> },
  ];

  const searchFn = (row: User, q: string) =>
    row.name.toLowerCase().includes(q.toLowerCase()) ||
    row.email.toLowerCase().includes(q.toLowerCase()) ||
    row.location.toLowerCase().includes(q.toLowerCase());

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'الاسم مطلوب';
    if (!form.email.includes('@')) errs.email = 'بريد إلكتروني غير صالح';
    if (!form.phone.trim()) errs.phone = 'رقم الهاتف مطلوب';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleOpenCreate = () => {
    setEditUser(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setShowModal(true);
  };

  const handleOpenEdit = (user: User) => {
    setEditUser(user);
    setForm({ name: user.name, email: user.email, role: user.role, status: user.status, phone: user.phone, location: user.location, avatar: user.avatar, joinDate: user.joinDate, lastActive: user.lastActive, ordersCount: user.ordersCount, totalSpent: user.totalSpent });
    setErrors({});
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (!validate()) return;
    if (editUser) {
      setUsers(prev => prev.map(u => u.id === editUser.id ? { ...u, ...form } : u));
    } else {
      const initials = form.name.split(' ').map((p: string) => p[0]).join('').slice(0, 2);
      const today = new Date().toISOString().slice(0, 10);
      const newUser: User = { ...form, id: Date.now(), avatar: initials, joinDate: today, lastActive: today };
      setUsers(prev => [...prev, newUser]);
    }
    setShowModal(false);
  };

  const handleDelete = () => {
    if (deleteUser) {
      setUsers(prev => prev.filter(u => u.id !== deleteUser.id));
      setDeleteUser(null);
    }
  };

  const handleExport = () => exportToCSV(
    users.map(u => ({ ...u } as Record<string, unknown>)),
    'المستخدمون',
    [
      { key: 'name', label: 'الاسم' }, { key: 'email', label: 'البريد' }, { key: 'role', label: 'الدور' },
      { key: 'status', label: 'الحالة' }, { key: 'location', label: 'الموقع' }, { key: 'ordersCount', label: 'الطلبات' },
    ]
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة المستخدمين</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{users.length} مستخدم مسجل</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={handleExport} icon={<span>📥</span>}>تصدير CSV</Button>
          {hasPermission('editor') && (
            <Button size="sm" onClick={handleOpenCreate} icon={<span>+</span>}>إضافة مستخدم</Button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'المجموع', value: users.length, color: 'text-slate-700 dark:text-white' },
          { label: 'نشط', value: users.filter(u => u.status === 'active').length, color: 'text-emerald-600 dark:text-emerald-400' },
          { label: 'غير نشط', value: users.filter(u => u.status === 'inactive').length, color: 'text-amber-600 dark:text-amber-400' },
          { label: 'موقوف', value: users.filter(u => u.status === 'suspended').length, color: 'text-red-600 dark:text-red-400' },
        ].map(s => (
          <div key={s.label} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
            <p className="text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <select value={filterRole} onChange={e => setFilterRole(e.target.value)}
          className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="all">جميع الأدوار</option>
          <option value="admin">مدير</option>
          <option value="editor">محرر</option>
          <option value="viewer">مشاهد</option>
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="all">جميع الحالات</option>
          <option value="active">نشط</option>
          <option value="inactive">غير نشط</option>
          <option value="suspended">موقوف</option>
        </select>
        {(filterRole !== 'all' || filterStatus !== 'all') && (
          <Button variant="ghost" size="sm" onClick={() => { setFilterRole('all'); setFilterStatus('all'); }}>مسح الفلاتر ✕</Button>
        )}
      </div>

      <Card>
        {filtered.length === 0 ? (
          <EmptyState icon="👥" title="لا يوجد مستخدمون" description="لا توجد نتائج تطابق الفلاتر المحددة"
            action={<Button variant="secondary" onClick={() => { setFilterRole('all'); setFilterStatus('all'); }}>مسح الفلاتر</Button>} />
        ) : (
          <DataTable<User>
            data={filtered}
            columns={columns}
            pageSize={8}
            searchable={true}
            searchFn={searchFn}
            actions={(row) => (
              <>
                <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(row)}>✏️</Button>
                {hasPermission('admin') && (
                  <Button variant="ghost" size="sm" onClick={() => setDeleteUser(row)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">🗑️</Button>
                )}
              </>
            )}
          />
        )}
      </Card>

      {/* Create/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editUser ? 'تعديل المستخدم' : 'إضافة مستخدم جديد'} size="md">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="الاسم الكامل" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} error={errors.name} placeholder="أدخل الاسم" className="col-span-2" />
            <Input label="البريد الإلكتروني" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} error={errors.email} placeholder="email@example.com" type="email" />
            <Input label="رقم الهاتف" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} error={errors.phone} placeholder="+966..." />
            <Select label="الدور" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value as Role }))}>
              <option value="viewer">مشاهد</option>
              <option value="editor">محرر</option>
              <option value="admin">مدير</option>
            </Select>
            <Select label="الحالة" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as UserStatus }))}>
              <option value="active">نشط</option>
              <option value="inactive">غير نشط</option>
              <option value="suspended">موقوف</option>
            </Select>
            <Input label="الموقع" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} placeholder="المدينة، الدولة" className="col-span-2" />
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
            <Button onClick={handleSubmit}>{editUser ? 'حفظ التعديلات' : 'إضافة المستخدم'}</Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteUser} onClose={() => setDeleteUser(null)} title="تأكيد الحذف" size="sm">
        <div className="space-y-4">
          <p className="text-slate-600 dark:text-slate-300">
            هل أنت متأكد من حذف المستخدم <strong className="text-slate-800 dark:text-white">{deleteUser?.name}</strong>؟
            لا يمكن التراجع عن هذا الإجراء.
          </p>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setDeleteUser(null)}>إلغاء</Button>
            <Button variant="danger" onClick={handleDelete}>حذف</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
