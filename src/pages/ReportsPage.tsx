import { useState } from 'react';
import { Card, Button } from '../components/ui';
import { RevenueAreaChart, OrdersBarChart, CategoryPieChart } from '../components/charts/Charts';
import { REVENUE_CHART_DATA, ORDERS_CHART_DATA, CATEGORY_CHART_DATA, MOCK_ORDERS } from '../data/mockData';
import { formatCurrency } from '../utils/exportCSV';

const PERIODS = ['هذا الأسبوع', 'هذا الشهر', 'هذا الربع', 'هذا العام'];

export function ReportsPage() {
  const [period, setPeriod] = useState('هذا العام');

  const topProducts = MOCK_ORDERS.reduce((acc, o) => {
    const key = o.product;
    acc[key] = (acc[key] || 0) + o.amount;
    return acc;
  }, {} as Record<string, number>);

  const sortedProducts = Object.entries(topProducts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const maxRevenue = sortedProducts[0]?.[1] || 1;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">التقارير والتحليلات</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">تحليل شامل لأداء المنصة</p>
        </div>
        <div className="flex gap-1 bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
          {PERIODS.map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${period === p ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'إجمالي الإيرادات', value: formatCurrency(930200), change: '+18.2%', positive: true },
          { label: 'متوسط قيمة الطلب', value: formatCurrency(3420), change: '+5.7%', positive: true },
          { label: 'معدل التحويل', value: '3.8%', change: '-0.4%', positive: false },
          { label: 'رضا العملاء', value: '4.7/5', change: '+0.3', positive: true },
        ].map(kpi => (
          <div key={kpi.label} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">{kpi.label}</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">{kpi.value}</p>
            <span className={`text-xs font-semibold mt-1.5 block ${kpi.positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>{kpi.change}</span>
          </div>
        ))}
      </div>

      {/* Revenue chart */}
      <Card title="الإيرادات الشهرية - 2023" action={<Button variant="outline" size="sm" icon={<span>📥</span>}>تصدير</Button>}>
        <div className="p-5">
          <RevenueAreaChart data={REVENUE_CHART_DATA} height={320} />
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="الطلبات اليومية">
          <div className="p-5">
            <OrdersBarChart data={ORDERS_CHART_DATA} height={280} />
          </div>
        </Card>
        <Card title="توزيع الفئات">
          <div className="p-5">
            <CategoryPieChart data={CATEGORY_CHART_DATA} height={280} />
          </div>
        </Card>
      </div>

      {/* Top Products */}
      <Card title="أعلى المنتجات مبيعاً">
        <div className="p-5 space-y-4">
          {sortedProducts.map(([product, revenue], idx) => (
            <div key={product} className="flex items-center gap-4">
              <span className="w-6 text-center text-sm font-bold text-slate-400">#{idx + 1}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">{product}</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mr-4">{formatCurrency(revenue)}</p>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-500 rounded-full transition-all duration-1000"
                    style={{ width: `${(revenue / maxRevenue) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
