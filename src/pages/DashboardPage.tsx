import { Card, StatCard, Badge } from '../components/ui';
import { RevenueAreaChart, OrdersBarChart, CategoryPieChart } from '../components/charts/Charts';
import { REVENUE_CHART_DATA, ORDERS_CHART_DATA, CATEGORY_CHART_DATA, MOCK_ORDERS, STATS } from '../data/mockData';
import { formatCurrency } from '../utils/exportCSV';

const ORDER_STATUS_LABEL: Record<string, string> = {
  completed: 'مكتمل', processing: 'جارٍ', pending: 'معلق', cancelled: 'ملغي', refunded: 'مسترجع',
};
const ORDER_STATUS_BADGE: Record<string, 'success' | 'info' | 'warning' | 'danger' | 'default'> = {
  completed: 'success', processing: 'info', pending: 'warning', cancelled: 'danger', refunded: 'default',
};

export function DashboardPage() {
  const recentOrders = MOCK_ORDERS.slice(0, 6);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">لوحة التحكم</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">مرحباً بك، إليك ملخص أداء اليوم</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="إجمالي المستخدمين"
          value={STATS.totalUsers.toLocaleString('ar-SA')}
          change={12.5}
          icon={<span className="text-xl">👥</span>}
          color="bg-primary-100 dark:bg-primary-900/30"
          subtitle={`${STATS.activeUsers.toLocaleString('ar-SA')} نشط`}
        />
        <StatCard
          title="الإيرادات الشهرية"
          value={formatCurrency(STATS.monthlyRevenue)}
          change={8.2}
          icon={<span className="text-xl">💰</span>}
          color="bg-emerald-100 dark:bg-emerald-900/30"
          subtitle="ديسمبر 2023"
        />
        <StatCard
          title="إجمالي الطلبات"
          value={STATS.totalOrders.toLocaleString('ar-SA')}
          change={-3.1}
          icon={<span className="text-xl">📦</span>}
          color="bg-amber-100 dark:bg-amber-900/30"
          subtitle={`${STATS.pendingOrders} معلق`}
        />
        <StatCard
          title="معدل الإنجاز"
          value={`${STATS.completionRate}%`}
          change={1.8}
          icon={<span className="text-xl">📈</span>}
          color="bg-cyan-100 dark:bg-cyan-900/30"
          subtitle="من إجمالي الطلبات"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card title="الإيرادات الشهرية" className="xl:col-span-2">
          <div className="p-4">
            <RevenueAreaChart data={REVENUE_CHART_DATA} height={280} />
          </div>
        </Card>
        <Card title="توزيع الفئات">
          <div className="p-4">
            <CategoryPieChart data={CATEGORY_CHART_DATA} height={280} />
          </div>
        </Card>
      </div>

      {/* Orders Chart + Recent Orders */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card title="الطلبات الأسبوعية">
          <div className="p-4">
            <OrdersBarChart data={ORDERS_CHART_DATA} height={240} />
          </div>
        </Card>

        <Card title="أحدث الطلبات" className="xl:col-span-2" action={
          <a href="/orders" className="text-sm text-primary-600 dark:text-primary-400 hover:underline">عرض الكل</a>
        }>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-700/30">
                  <th className="px-4 py-3 text-right text-xs text-slate-500 dark:text-slate-400 font-semibold">رقم الطلب</th>
                  <th className="px-4 py-3 text-right text-xs text-slate-500 dark:text-slate-400 font-semibold">العميل</th>
                  <th className="px-4 py-3 text-right text-xs text-slate-500 dark:text-slate-400 font-semibold">المبلغ</th>
                  <th className="px-4 py-3 text-right text-xs text-slate-500 dark:text-slate-400 font-semibold">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {recentOrders.map(order => (
                  <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-primary-600 dark:text-primary-400 font-semibold">{order.id}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{order.customerName}</td>
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">{formatCurrency(order.amount)}</td>
                    <td className="px-4 py-3">
                      <Badge variant={ORDER_STATUS_BADGE[order.status]}>{ORDER_STATUS_LABEL[order.status]}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'الإيرادات الكلية', value: formatCurrency(STATS.totalRevenue), icon: '💎' },
          { label: 'متوسط قيمة الطلب', value: formatCurrency(Math.round(STATS.totalRevenue / STATS.totalOrders)), icon: '🧾' },
          { label: 'مستخدمون جدد هذا الشهر', value: '148', icon: '✨' },
          { label: 'طلبات اليوم', value: '37', icon: '⚡' },
        ].map(stat => (
          <div key={stat.label} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-center shadow-sm">
            <div className="text-2xl mb-2">{stat.icon}</div>
            <p className="text-xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
