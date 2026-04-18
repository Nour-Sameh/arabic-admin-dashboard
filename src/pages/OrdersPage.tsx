import { useState, useMemo } from 'react';
import { Card, Badge, Button, Modal, Select, EmptyState } from '../components/ui';
import { DataTable } from '../components/tables/DataTable';
import type { Column } from '../components/tables/DataTable';
import type { Order, OrderStatus } from '../types';
import { MOCK_ORDERS } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';
import { exportToCSV, formatCurrency, formatDate } from '../utils/exportCSV';

const STATUS_LABELS: Record<OrderStatus, string> = {
  completed: 'مكتمل', processing: 'جارٍ', pending: 'معلق', cancelled: 'ملغي', refunded: 'مسترجع'
};
const STATUS_BADGE: Record<OrderStatus, 'success' | 'info' | 'warning' | 'danger' | 'default'> = {
  completed: 'success', processing: 'info', pending: 'warning', cancelled: 'danger', refunded: 'default'
};

export function OrdersPage() {
  const { hasPermission } = useAuth();
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [viewOrder, setViewOrder] = useState<Order | null>(null);
  const [editStatus, setEditStatus] = useState<{ order: Order; status: OrderStatus } | null>(null);

  const categories = [...new Set(orders.map(o => o.category))];

  const filtered = useMemo(() => orders.filter(o => {
    if (filterStatus !== 'all' && o.status !== filterStatus) return false;
    if (filterCategory !== 'all' && o.category !== filterCategory) return false;
    return true;
  }), [orders, filterStatus, filterCategory]);

  const totalRevenue = filtered
    .filter(o => o.status === 'completed')
    .reduce((s, o) => s + o.amount, 0);

  const columns: Column<Order>[] = [
    { key: 'id', title: 'رقم الطلب', sortable: true, render: (row) => <span className="font-mono text-xs font-bold text-primary-600 dark:text-primary-400">{row.id}</span> },
    { key: 'customerName', title: 'العميل', sortable: true, render: (row) => <span>{row.customerName}</span> },
    { key: 'product', title: 'المنتج', sortable: true, render: (row) => <span className="text-slate-700 dark:text-slate-200 font-medium">{row.product}</span> },
    { key: 'category', title: 'الفئة', sortable: true, render: (row) => <Badge variant="default">{row.category}</Badge> },
    { key: 'amount', title: 'المبلغ', sortable: true, render: (row) => <span className="font-bold text-slate-800 dark:text-slate-100">{formatCurrency(row.amount)}</span> },
    { key: 'status', title: 'الحالة', sortable: true, render: (row) => <Badge variant={STATUS_BADGE[row.status]}>{STATUS_LABELS[row.status]}</Badge> },
    { key: 'paymentMethod', title: 'طريقة الدفع', sortable: false, render: (row) => <span className="text-slate-600 dark:text-slate-400 text-xs">{row.paymentMethod}</span> },
    { key: 'date', title: 'التاريخ', sortable: true, render: (row) => <span className="text-slate-500 dark:text-slate-400 text-xs">{formatDate(row.date)}</span> },
  ];

  const searchFn = (row: Order, q: string) =>
    row.customerName.toLowerCase().includes(q.toLowerCase()) ||
    row.product.toLowerCase().includes(q.toLowerCase()) ||
    row.id.toLowerCase().includes(q.toLowerCase());

  const handleUpdateStatus = () => {
    if (!editStatus) return;
    setOrders(prev => prev.map(o => o.id === editStatus.order.id ? { ...o, status: editStatus.status } : o));
    setEditStatus(null);
  };

  const handleExport = () => exportToCSV(
    orders.map(o => ({ ...o } as Record<string, unknown>)),
    'الطلبات',
    [
      { key: 'id', label: 'رقم الطلب' }, { key: 'customerName', label: 'العميل' },
      { key: 'product', label: 'المنتج' }, { key: 'amount', label: 'المبلغ' },
      { key: 'status', label: 'الحالة' }, { key: 'date', label: 'التاريخ' },
    ]
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">الطلبات والمعاملات</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{orders.length} طلب إجمالاً</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} icon={<span>📥</span>}>تصدير CSV</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {[
          { label: 'المجموع', value: orders.length, color: 'text-slate-800 dark:text-white' },
          { label: 'مكتمل', value: orders.filter(o => o.status === 'completed').length, color: 'text-emerald-600' },
          { label: 'جارٍ', value: orders.filter(o => o.status === 'processing').length, color: 'text-blue-600' },
          { label: 'معلق', value: orders.filter(o => o.status === 'pending').length, color: 'text-amber-600' },
          { label: 'ملغي', value: orders.filter(o => o.status === 'cancelled').length, color: 'text-red-600' },
        ].map(s => (
          <div key={s.label} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
            <p className={`text-xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Revenue Banner */}
      <div className="bg-gradient-to-l from-primary-600 to-primary-800 dark:from-primary-700 dark:to-primary-900 rounded-xl p-5 text-white">
        <p className="text-sm opacity-80">إجمالي الإيرادات المكتملة</p>
        <p className="text-3xl font-bold mt-1">{formatCurrency(totalRevenue)}</p>
        <p className="text-xs opacity-70 mt-1">
          من {filtered.filter(o => o.status === 'completed').length} طلب مكتمل
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="all">جميع الحالات</option>
          {(Object.keys(STATUS_LABELS) as OrderStatus[]).map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
        </select>
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}
          className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="all">جميع الفئات</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {(filterStatus !== 'all' || filterCategory !== 'all') && (
          <Button variant="ghost" size="sm" onClick={() => { setFilterStatus('all'); setFilterCategory('all'); }}>مسح الفلاتر ✕</Button>
        )}
      </div>

      <Card>
        {filtered.length === 0 ? (
          <EmptyState icon="📦" title="لا توجد طلبات" description="لا توجد طلبات تطابق معايير البحث"
            action={<Button variant="secondary" onClick={() => { setFilterStatus('all'); setFilterCategory('all'); }}>مسح الفلاتر</Button>} />
        ) : (
          <DataTable<Order>
            data={filtered}
            columns={columns}
            pageSize={8}
            searchable={true}
            searchFn={searchFn}
            actions={(row) => (
              <>
                <Button variant="ghost" size="sm" onClick={() => setViewOrder(row)}>👁️</Button>
                {hasPermission('editor') && (
                  <Button variant="ghost" size="sm" onClick={() => setEditStatus({ order: row, status: row.status })}>✏️</Button>
                )}
              </>
            )}
          />
        )}
      </Card>

      {/* View Order Modal */}
      {viewOrder && (
        <Modal isOpen={!!viewOrder} onClose={() => setViewOrder(null)} title={`تفاصيل الطلب ${viewOrder.id}`} size="md">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              {([
                ['رقم الطلب', viewOrder.id],
                ['العميل', viewOrder.customerName],
                ['المنتج', viewOrder.product],
                ['الفئة', viewOrder.category],
                ['المبلغ', formatCurrency(viewOrder.amount)],
                ['عدد القطع', String(viewOrder.items)],
                ['طريقة الدفع', viewOrder.paymentMethod],
                ['التاريخ', formatDate(viewOrder.date)],
              ] as [string, string][]).map(([label, value]) => (
                <div key={label} className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{label}</p>
                  <p className="font-medium text-slate-800 dark:text-slate-200">{value}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
              <span className="text-sm text-slate-500">الحالة الحالية</span>
              <Badge variant={STATUS_BADGE[viewOrder.status]}>{STATUS_LABELS[viewOrder.status]}</Badge>
            </div>
          </div>
        </Modal>
      )}

      {/* Edit Status Modal */}
      {editStatus && (
        <Modal isOpen={!!editStatus} onClose={() => setEditStatus(null)} title="تحديث حالة الطلب" size="sm">
          <div className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              تحديث حالة الطلب <strong>{editStatus.order.id}</strong>
            </p>
            <Select
              label="الحالة الجديدة"
              value={editStatus.status}
              onChange={e => setEditStatus(s => s ? { ...s, status: e.target.value as OrderStatus } : null)}
            >
              {(Object.keys(STATUS_LABELS) as OrderStatus[]).map(s => (
                <option key={s} value={s}>{STATUS_LABELS[s]}</option>
              ))}
            </Select>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setEditStatus(null)}>إلغاء</Button>
              <Button onClick={handleUpdateStatus}>تحديث</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
