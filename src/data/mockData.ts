import type { User, Order, Notification, ActivityLog, ChartData } from '../types';

export const MOCK_USERS: User[] = [
  { id: 1, name: 'أحمد محمد علي', email: 'ahmed@example.com', role: 'admin', status: 'active', avatar: 'أم', joinDate: '2023-01-15', lastActive: '2024-01-20', ordersCount: 24, totalSpent: 15800, phone: '+966501234567', location: 'الرياض، السعودية' },
  { id: 2, name: 'سارة عبدالله', email: 'sara@example.com', role: 'editor', status: 'active', avatar: 'سع', joinDate: '2023-02-20', lastActive: '2024-01-19', ordersCount: 18, totalSpent: 9200, phone: '+966502345678', location: 'جدة، السعودية' },
  { id: 3, name: 'محمد إبراهيم', email: 'mohammed@example.com', role: 'viewer', status: 'active', avatar: 'مإ', joinDate: '2023-03-10', lastActive: '2024-01-18', ordersCount: 31, totalSpent: 22100, phone: '+966503456789', location: 'القاهرة، مصر' },
  { id: 4, name: 'فاطمة حسن', email: 'fatima@example.com', role: 'editor', status: 'inactive', avatar: 'فح', joinDate: '2023-04-05', lastActive: '2024-01-10', ordersCount: 7, totalSpent: 3400, phone: '+966504567890', location: 'دبي، الإمارات' },
  { id: 5, name: 'خالد عمر', email: 'khaled@example.com', role: 'viewer', status: 'active', avatar: 'خع', joinDate: '2023-05-12', lastActive: '2024-01-20', ordersCount: 42, totalSpent: 31000, phone: '+966505678901', location: 'بيروت، لبنان' },
  { id: 6, name: 'نورة الشمري', email: 'noura@example.com', role: 'viewer', status: 'suspended', avatar: 'نش', joinDate: '2023-06-18', lastActive: '2023-12-15', ordersCount: 3, totalSpent: 1200, phone: '+966506789012', location: 'الكويت' },
  { id: 7, name: 'عمر الرشيد', email: 'omar@example.com', role: 'editor', status: 'active', avatar: 'عر', joinDate: '2023-07-22', lastActive: '2024-01-20', ordersCount: 15, totalSpent: 8750, phone: '+966507890123', location: 'عمّان، الأردن' },
  { id: 8, name: 'ليلى منصور', email: 'layla@example.com', role: 'viewer', status: 'active', avatar: 'لم', joinDate: '2023-08-30', lastActive: '2024-01-17', ordersCount: 9, totalSpent: 5300, phone: '+966508901234', location: 'الدار البيضاء، المغرب' },
  { id: 9, name: 'يوسف الخالدي', email: 'yousef@example.com', role: 'viewer', status: 'active', avatar: 'يخ', joinDate: '2023-09-14', lastActive: '2024-01-16', ordersCount: 27, totalSpent: 19500, phone: '+966509012345', location: 'بغداد، العراق' },
  { id: 10, name: 'ريم الأحمدي', email: 'reem@example.com', role: 'editor', status: 'active', avatar: 'رأ', joinDate: '2023-10-08', lastActive: '2024-01-19', ordersCount: 11, totalSpent: 6800, phone: '+966500123456', location: 'الرياض، السعودية' },
  { id: 11, name: 'بدر العتيبي', email: 'badr@example.com', role: 'viewer', status: 'inactive', avatar: 'بع', joinDate: '2023-11-25', lastActive: '2024-01-05', ordersCount: 4, totalSpent: 2100, phone: '+966511234567', location: 'الدمام، السعودية' },
  { id: 12, name: 'هنا الزهراني', email: 'hana@example.com', role: 'viewer', status: 'active', avatar: 'هز', joinDate: '2023-12-01', lastActive: '2024-01-20', ordersCount: 19, totalSpent: 12400, phone: '+966512345678', location: 'مكة المكرمة، السعودية' },
];

export const MOCK_ORDERS: Order[] = [
  { id: 'ORD-2401', customerId: 1, customerName: 'أحمد محمد علي', product: 'لابتوب ماك بوك برو', category: 'إلكترونيات', amount: 12500, status: 'completed', date: '2024-01-20', paymentMethod: 'بطاقة ائتمان', items: 1 },
  { id: 'ORD-2402', customerId: 2, customerName: 'سارة عبدالله', product: 'هاتف آيفون 15 برو', category: 'هواتف', amount: 4800, status: 'processing', date: '2024-01-19', paymentMethod: 'تحويل بنكي', items: 1 },
  { id: 'ORD-2403', customerId: 3, customerName: 'محمد إبراهيم', product: 'ساعة أبل ووتش', category: 'ملحقات', amount: 1900, status: 'pending', date: '2024-01-19', paymentMethod: 'STC Pay', items: 2 },
  { id: 'ORD-2404', customerId: 5, customerName: 'خالد عمر', product: 'سماعات AirPods Pro', category: 'صوتيات', amount: 950, status: 'completed', date: '2024-01-18', paymentMethod: 'بطاقة ائتمان', items: 1 },
  { id: 'ORD-2405', customerId: 7, customerName: 'عمر الرشيد', product: 'تلفاز سامسونج 65 بوصة', category: 'أجهزة منزلية', amount: 7200, status: 'cancelled', date: '2024-01-18', paymentMethod: 'مدى', items: 1 },
  { id: 'ORD-2406', customerId: 8, customerName: 'ليلى منصور', product: 'كاميرا سوني Alpha', category: 'تصوير', amount: 8500, status: 'completed', date: '2024-01-17', paymentMethod: 'بطاقة ائتمان', items: 3 },
  { id: 'ORD-2407', customerId: 9, customerName: 'يوسف الخالدي', product: 'جهاز iPad Pro', category: 'أجهزة لوحية', amount: 3800, status: 'processing', date: '2024-01-17', paymentMethod: 'Apple Pay', items: 1 },
  { id: 'ORD-2408', customerId: 10, customerName: 'ريم الأحمدي', product: 'طابعة HP LaserJet', category: 'مكتبيات', amount: 1200, status: 'completed', date: '2024-01-16', paymentMethod: 'تحويل بنكي', items: 1 },
  { id: 'ORD-2409', customerId: 12, customerName: 'هنا الزهراني', product: 'راوتر ASUS WiFi 6', category: 'شبكات', amount: 780, status: 'completed', date: '2024-01-15', paymentMethod: 'مدى', items: 1 },
  { id: 'ORD-2410', customerId: 1, customerName: 'أحمد محمد علي', product: 'شاشة Dell 4K', category: 'شاشات', amount: 2100, status: 'refunded', date: '2024-01-14', paymentMethod: 'بطاقة ائتمان', items: 2 },
  { id: 'ORD-2411', customerId: 3, customerName: 'محمد إبراهيم', product: 'لوحة مفاتيح Logitech', category: 'ملحقات', amount: 350, status: 'completed', date: '2024-01-13', paymentMethod: 'STC Pay', items: 1 },
  { id: 'ORD-2412', customerId: 5, customerName: 'خالد عمر', product: 'هارد ديسك Samsung SSD', category: 'تخزين', amount: 480, status: 'completed', date: '2024-01-12', paymentMethod: 'Apple Pay', items: 2 },
  { id: 'ORD-2413', customerId: 7, customerName: 'عمر الرشيد', product: 'مكيف سبليت LG', category: 'أجهزة منزلية', amount: 3400, status: 'processing', date: '2024-01-11', paymentMethod: 'تحويل بنكي', items: 1 },
  { id: 'ORD-2414', customerId: 9, customerName: 'يوسف الخالدي', product: 'مصباح Philips ذكي', category: 'منزل ذكي', amount: 220, status: 'pending', date: '2024-01-10', paymentMethod: 'مدى', items: 5 },
  { id: 'ORD-2415', customerId: 2, customerName: 'سارة عبدالله', product: 'ميكروفون Blue Yeti', category: 'صوتيات', amount: 650, status: 'completed', date: '2024-01-09', paymentMethod: 'بطاقة ائتمان', items: 1 },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 1, title: 'طلب جديد', message: 'تم استلام طلب جديد من أحمد محمد بقيمة 12,500 ريال', type: 'info', isRead: false, createdAt: '2024-01-20T10:30:00' },
  { id: 2, title: 'دفعة مكتملة', message: 'تمت معالجة الدفعة ORD-2404 بنجاح', type: 'success', isRead: false, createdAt: '2024-01-20T09:15:00' },
  { id: 3, title: 'تحذير المخزون', message: 'المخزون من هاتف آيفون 15 منخفض جداً (3 قطع متبقية)', type: 'warning', isRead: false, createdAt: '2024-01-19T16:45:00' },
  { id: 4, title: 'خطأ في الدفع', message: 'فشل تحصيل دفعة الطلب ORD-2410', type: 'error', isRead: true, createdAt: '2024-01-19T14:20:00' },
  { id: 5, title: 'مستخدم جديد', message: 'انضم هنا الزهراني إلى المنصة', type: 'success', isRead: true, createdAt: '2024-01-18T11:00:00' },
  { id: 6, title: 'تحديث النظام', message: 'سيتم إجراء صيانة مجدولة في 25 يناير', type: 'info', isRead: true, createdAt: '2024-01-17T08:00:00' },
];

export const MOCK_ACTIVITY_LOGS: ActivityLog[] = [
  { id: 1, userId: 1, userName: 'أحمد محمد علي', action: 'تسجيل دخول', target: 'النظام', createdAt: '2024-01-20T10:30:00', ip: '192.168.1.1' },
  { id: 2, userId: 1, userName: 'أحمد محمد علي', action: 'إضافة مستخدم', target: 'هنا الزهراني', createdAt: '2024-01-20T10:45:00', ip: '192.168.1.1' },
  { id: 3, userId: 2, userName: 'سارة عبدالله', action: 'تعديل منتج', target: 'آيفون 15 برو', createdAt: '2024-01-20T11:00:00', ip: '192.168.1.2' },
  { id: 4, userId: 1, userName: 'أحمد محمد علي', action: 'حذف طلب', target: 'ORD-2399', createdAt: '2024-01-20T11:30:00', ip: '192.168.1.1' },
  { id: 5, userId: 7, userName: 'عمر الرشيد', action: 'تصدير بيانات', target: 'قائمة المستخدمين', createdAt: '2024-01-20T12:00:00', ip: '10.0.0.5' },
  { id: 6, userId: 2, userName: 'سارة عبدالله', action: 'تغيير كلمة المرور', target: 'حسابها الشخصي', createdAt: '2024-01-20T13:15:00', ip: '192.168.1.2' },
  { id: 7, userId: 10, userName: 'ريم الأحمدي', action: 'إضافة طلب', target: 'ORD-2415', createdAt: '2024-01-20T14:00:00', ip: '10.0.0.8' },
  { id: 8, userId: 1, userName: 'أحمد محمد علي', action: 'تعديل الإعدادات', target: 'إعدادات النظام', createdAt: '2024-01-20T15:30:00', ip: '192.168.1.1' },
  { id: 9, userId: 3, userName: 'محمد إبراهيم', action: 'تسجيل دخول', target: 'النظام', createdAt: '2024-01-20T16:00:00', ip: '10.0.0.3' },
  { id: 10, userId: 7, userName: 'عمر الرشيد', action: 'إلغاء طلب', target: 'ORD-2405', createdAt: '2024-01-20T16:45:00', ip: '10.0.0.5' },
];

export const REVENUE_CHART_DATA: ChartData[] = [
  { name: 'يناير', value: 42000, value2: 31000, value3: 11000 },
  { name: 'فبراير', value: 58000, value2: 45000, value3: 13000 },
  { name: 'مارس', value: 51000, value2: 38000, value3: 13000 },
  { name: 'أبريل', value: 74000, value2: 55000, value3: 19000 },
  { name: 'مايو', value: 63000, value2: 47000, value3: 16000 },
  { name: 'يونيو', value: 89000, value2: 68000, value3: 21000 },
  { name: 'يوليو', value: 95000, value2: 72000, value3: 23000 },
  { name: 'أغسطس', value: 82000, value2: 61000, value3: 21000 },
  { name: 'سبتمبر', value: 110000, value2: 83000, value3: 27000 },
  { name: 'أكتوبر', value: 98000, value2: 74000, value3: 24000 },
  { name: 'نوفمبر', value: 125000, value2: 95000, value3: 30000 },
  { name: 'ديسمبر', value: 143000, value2: 108000, value3: 35000 },
];

export const ORDERS_CHART_DATA: ChartData[] = [
  { name: 'السبت', value: 45, value2: 12 },
  { name: 'الأحد', value: 58, value2: 18 },
  { name: 'الاثنين', value: 72, value2: 25 },
  { name: 'الثلاثاء', value: 64, value2: 20 },
  { name: 'الأربعاء', value: 91, value2: 31 },
  { name: 'الخميس', value: 85, value2: 28 },
  { name: 'الجمعة', value: 38, value2: 9 },
];

export const CATEGORY_CHART_DATA = [
  { name: 'إلكترونيات', value: 35 },
  { name: 'هواتف', value: 28 },
  { name: 'ملحقات', value: 18 },
  { name: 'أجهزة منزلية', value: 12 },
  { name: 'أخرى', value: 7 },
];

export const STATS = {
  totalUsers: 1284,
  activeUsers: 1102,
  totalRevenue: 930200,
  monthlyRevenue: 143000,
  totalOrders: 5847,
  pendingOrders: 124,
  completionRate: 94.2,
};
