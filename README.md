# 🖥️ لوحة التحكم الإدارية — Arabic Admin Dashboard

> لوحة تحكم إدارية متكاملة باللغة العربية، مبنية بـ React + TypeScript + Tailwind CSS

---

## ✨ المميزات

- 🌙 **وضع داكن / فاتح** مع حفظ التفضيل
- 🌐 **واجهة عربية كاملة** مع دعم RTL
- 📱 **تصميم متجاوب** — موبايل، تابلت، ديسكتوب
- 🔐 **نظام أدوار** — مدير / محرر / مشاهد
- 📊 **رسوم بيانية تفاعلية** مع Recharts
- 📥 **تصدير CSV** بترميز UTF-8 (يدعم العربية في Excel)
- 🔔 **نظام إشعارات** مع عداد غير مقروء
- 🔍 **بحث عالمي** في شريط التنقل
- ↔️ **Sidebar قابل للطي** مع أيقونات فقط
- ✅ **TypeScript صارم** — بناء خالٍ من الأخطاء

---

## 🗂️ هيكل المشروع

```
arabic-admin-dashboard/
├── index.html                          # HTML الرئيسي (lang="ar" dir="rtl")
├── package.json
├── vite.config.ts
├── tailwind.config.js                  # Dark mode + خط Cairo
├── tsconfig.json
├── tsconfig.node.json
├── postcss.config.js
└── src/
    ├── main.tsx                        # نقطة البداية
    ├── App.tsx                         # التوجيه الكامل (React Router)
    ├── index.css                       # خطوط + RTL + Custom Scrollbar
    │
    ├── types/
    │   └── index.ts                    # جميع أنواع TypeScript
    │
    ├── data/
    │   └── mockData.ts                 # بيانات تجريبية عربية (12 مستخدم، 15 طلب)
    │
    ├── contexts/
    │   ├── ThemeContext.tsx             # إدارة الوضع الداكن/الفاتح
    │   └── AuthContext.tsx             # إدارة المصادقة والأدوار
    │
    ├── hooks/
    │   └── index.ts                    # useDebounce, useSort, usePagination, useLocalStorage
    │
    ├── utils/
    │   └── exportCSV.ts               # تصدير CSV + تنسيق الأرقام والتواريخ بالعربي
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Layout.tsx              # التخطيط الرئيسي
    │   │   ├── Sidebar.tsx             # الشريط الجانبي
    │   │   └── Navbar.tsx              # شريط التنقل العلوي
    │   │
    │   ├── ui/
    │   │   └── index.tsx               # Badge, Button, Card, StatCard,
    │   │                               # Input, Select, Modal, Avatar,
    │   │                               # LoadingSpinner, EmptyState, Tooltip
    │   │
    │   ├── charts/
    │   │   └── Charts.tsx              # RevenueAreaChart, OrdersBarChart,
    │   │                               # CategoryPieChart, MiniSparkline
    │   └── tables/
    │       └── DataTable.tsx           # جدول Generic مع فرز + بحث + ترقيم
    │
    └── pages/
        ├── DashboardPage.tsx           # الصفحة الرئيسية
        ├── UsersPage.tsx               # إدارة المستخدمين
        ├── OrdersPage.tsx              # الطلبات والمعاملات
        ├── ReportsPage.tsx             # التقارير والتحليلات
        ├── ActivityPage.tsx            # سجل النشاط
        ├── SettingsPage.tsx            # الإعدادات
        ├── ProfilePage.tsx             # الملف الشخصي
        └── NotFoundPage.tsx            # صفحة 404
```

---

## 🚀 التشغيل السريع

### المتطلبات
- Node.js **18+**
- npm أو yarn

### الخطوات

```bash
# 1. فك الضغط والدخول للمجلد
unzip arabic-admin-dashboard.zip
cd arabic-admin-dashboard

# 2. تثبيت الحزم
npm install

# 3. تشغيل في وضع التطوير
npm run dev
# يفتح على: http://localhost:5173

# 4. بناء للإنتاج
npm run build

# 5. معاينة البناء
npm run preview
```

---

## 🛠️ التقنيات المستخدمة

| التقنية | الإصدار | الغرض |
|---------|---------|-------|
| React | 18.2 | مكتبة الواجهة |
| TypeScript | 5.2 | الأنواع الصارمة |
| Tailwind CSS | 3.3 | التصميم السريع |
| Vite | 5.0 | بيئة التطوير والبناء |
| React Router | 6.20 | التوجيه بين الصفحات |
| Recharts | 2.10 | الرسوم البيانية |
| Lucide React | 0.294 | الأيقونات |
| clsx | 2.0 | دمج كلاسات CSS |
| date-fns | 2.30 | تنسيق التواريخ |
| خط Cairo | — | الخط العربي الأساسي |
| خط Tajawal | — | خط عربي احتياطي |

---

## 📄 الصفحات

### 1. لوحة التحكم `/`
- 4 بطاقات إحصائية (المستخدمون، الإيرادات، الطلبات، معدل الإنجاز)
- رسم بياني مساحي للإيرادات الشهرية (12 شهر)
- رسم بياني دائري لتوزيع الفئات
- رسم بياني شريطي للطلبات الأسبوعية
- جدول أحدث الطلبات
- 4 بطاقات إحصاء سريعة

### 2. إدارة المستخدمين `/users`
- جدول كامل مع فرز وبحث وترقيم
- إضافة مستخدم جديد (مع التحقق من البيانات)
- تعديل بيانات المستخدم
- حذف مع تأكيد (للمدراء فقط)
- فلترة حسب الدور والحالة
- تصدير CSV

### 3. الطلبات والمعاملات `/orders`
- جدول الطلبات مع فلترة متعددة
- عرض تفاصيل الطلب
- تحديث حالة الطلب
- بانر إجمالي الإيرادات
- تصدير CSV

### 4. التقارير `/reports`
- 4 مؤشرات KPI رئيسية
- رسوم بيانية تفاعلية
- تبديل الفترة الزمنية (أسبوع/شهر/ربع/سنة)
- قائمة أفضل المنتجات مع شريط تقدم

### 5. سجل النشاط `/activity`
- سجل Timeline لجميع العمليات
- فلترة حسب نوع النشاط
- تصدير CSV
- (**للمدراء فقط**)

### 6. الإعدادات `/settings`
- إعدادات النظام العامة
- تبديل الوضع الداكن/الفاتح
- اختيار لون النظام
- إعدادات الإشعارات
- إعدادات الأمان
- تأمين حسب الدور

### 7. الملف الشخصي `/profile`
- عرض وتعديل المعلومات الشخصية
- آخر النشاطات
- تغيير كلمة المرور

---

## 🔐 نظام الأدوار

| الدور | عرض | تعديل | حذف | إعدادات النظام |
|-------|-----|-------|-----|----------------|
| مدير (`admin`) | ✅ | ✅ | ✅ | ✅ |
| محرر (`editor`) | ✅ | ✅ | ❌ | ❌ |
| مشاهد (`viewer`) | ✅ | ❌ | ❌ | ❌ |

**للتبديل بين الأدوار:** انقر على صورة المستخدم في الشريط العلوي ← "تبديل إلى: ..."

---

## 🧩 المكونات القابلة لإعادة الاستخدام

### `<DataTable<T> />`
```tsx
<DataTable<User>
  data={users}
  columns={columns}
  pageSize={10}
  searchable={true}
  searchFn={(row, q) => row.name.includes(q)}
  actions={(row) => <Button onClick={() => edit(row)}>تعديل</Button>}
/>
```

### `<StatCard />`
```tsx
<StatCard
  title="إجمالي المستخدمين"
  value="1,284"
  change={12.5}
  icon={<UsersIcon />}
  color="bg-primary-100"
/>
```

### `<Modal />`
```tsx
<Modal isOpen={open} onClose={() => setOpen(false)} title="العنوان" size="md">
  {/* المحتوى */}
</Modal>
```

### `<Badge />`
```tsx
<Badge variant="success">نشط</Badge>
<Badge variant="danger">موقوف</Badge>
<Badge variant="warning">معلق</Badge>
<Badge variant="info">مدير</Badge>
```

---

## 🎨 نظام الألوان

| المتغير | الاستخدام |
|---------|-----------|
| `primary-*` | اللون الرئيسي (بنفسجي) |
| `emerald-*` | النجاح والحالة النشطة |
| `amber-*` | التحذيرات والمعلق |
| `red-*` | الأخطاء والحذف |
| `blue-*` | المعلومات |
| `slate-*` | النصوص والحدود |

---

## 📦 تصدير CSV

يدعم النظام تصدير البيانات بترميز **UTF-8 BOM** لضمان عرض العربية بشكل صحيح في Microsoft Excel وGoogle Sheets.

```ts
exportToCSV(data, 'اسم_الملف', [
  { key: 'name', label: 'الاسم' },
  { key: 'email', label: 'البريد الإلكتروني' },
]);
```

---

## 🔧 التخصيص

### تغيير اللون الرئيسي
في `tailwind.config.js`:
```js
colors: {
  primary: {
    500: '#6366f1',  // غيّر هذا اللون
    600: '#4f46e5',
    // ...
  }
}
```

### إضافة صفحة جديدة
1. أنشئ `src/pages/NewPage.tsx`
2. أضف المسار في `src/App.tsx`
3. أضف الرابط في `src/components/layout/Sidebar.tsx`

### إضافة بيانات حقيقية
استبدل الاستيرادات من `mockData.ts` بـ API calls في `src/services/` واستخدم React Query أو SWR للـ caching.

---

## 📱 التصميم المتجاوب

| الشاشة | السلوك |
|--------|--------|
| **موبايل** (`< 1024px`) | Sidebar يختفي ← زر القائمة يفتح Drawer |
| **تابلت** (`1024px+`) | Sidebar ظاهر دائماً |
| **ديسكتوب** (`1280px+`) | Sidebar قابل للطي مع الأيقونات فقط |

---

## 🐛 الأخطاء الشائعة

**المشكلة:** الخط العربي لا يظهر بشكل صحيح  
**الحل:** تأكد من الاتصال بالإنترنت لتحميل خط Google Cairo

**المشكلة:** `npm run dev` لا يعمل  
**الحل:** تأكد من تثبيت Node.js 18+ وتشغيل `npm install` أولاً

**المشكلة:** ملف CSV يظهر رموز غريبة في Excel  
**الحل:** الملف مُرمَّز بـ UTF-8 BOM — افتح Excel واختر "من نص/CSV" ثم حدد UTF-8

---

## 📄 الترخيص

MIT License — حر الاستخدام للمشاريع الشخصية والتجارية

---

> صُنع بـ ❤️ — لوحة تحكم عربية حديثة وجاهزة للإنتاج
