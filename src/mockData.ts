import { Customer, Invoice, Product, Staff } from "./types";

export const MOCK_INVOICES: Invoice[] = [
  { id: 'INV-1001', date: 'امروز 08:30', customerName: 'سوپرمارکت بهار', visitorName: 'خانم احمدی', driverName: 'علی رضایی (پیکان)', totalAmount: 4500000, paidAmount: 4500000, discount: 0, paymentMethod: 'کارتخوان', status: 'تحویل شده' },
  { id: 'INV-1002', date: 'امروز 09:15', customerName: 'فروشگاه بزرگ شهر', visitorName: 'خانم مرادی (تلفنی)', driverName: 'حسین کریمی (نیسان)', totalAmount: 12500000, paidAmount: 5000000, discount: 500000, paymentMethod: 'ترکیبی', status: 'مرجوعی جزئی' },
  { id: 'INV-1003', date: 'امروز 10:00', customerName: 'رستوران گلها', visitorName: 'خانم شفیعی', driverName: 'ممد تهرانی (پیکان)', totalAmount: 3200000, paidAmount: 0, discount: 0, paymentMethod: 'نسیه', status: 'در حال ارسال' },
  { id: 'INV-1004', date: 'امروز 11:45', customerName: 'خرید مستقیم از کامیون', visitorName: 'بدون ویزیتور', driverName: 'رضا حسینی (فروشنده)', totalAmount: 8900000, paidAmount: 8900000, discount: 0, paymentMethod: 'نقد', status: 'تحویل شده' },
  { id: 'INV-1005', date: 'دیروز 16:20', customerName: 'بوفه دانشگاه', visitorName: 'خانم احمدی', driverName: 'علی رضایی (پیکان)', totalAmount: 6700000, paidAmount: 0, discount: 200000, paymentMethod: 'چک', status: 'کسر بارگیری' },
];

export const MOCK_STAFF: Staff[] = [
  { id: 'S-01', name: 'خانم احمدی', role: 'ویزیتور حضوری', target: 500000000, realizedSales: 420000000, returns: 15000000, commissionRate: 0.03, attendance: 'حاضر' },
  { id: 'S-02', name: 'خانم شفیعی', role: 'ویزیتور حضوری', target: 500000000, realizedSales: 510000000, returns: 5000000, commissionRate: 0.035, attendance: 'حاضر' },
  { id: 'S-03', name: 'خانم مرادی', role: 'ویزیتور تلفنی', target: 300000000, realizedSales: 180000000, returns: 2000000, commissionRate: 0.015, attendance: 'مرخصی' },
  { id: 'S-04', name: 'علی رضایی', role: 'راننده توزیع', target: 0, realizedSales: 0, returns: 0, commissionRate: 0, attendance: 'حاضر' },
  { id: 'S-05', name: 'رضا حسینی', role: 'راننده-فروشنده', target: 400000000, realizedSales: 290000000, returns: 12000000, commissionRate: 0.04, attendance: 'حاضر' },
];

export const MOCK_PRODUCTS: Product[] = [
  { id: 'P-01', brand: 'زمزم', name: 'نوشابه مشکی ۱.۵ لیتری', warehouse: 'انبار مرکزی', stock: 1250, price: 25000 },
  { id: 'P-02', brand: 'بهنوش', name: 'ماءالشعیر کلاسیک قوطی', warehouse: 'انبار مرکزی', stock: 840, price: 18000 },
  { id: 'P-03', brand: 'اشی مشی', name: 'پفک نمکی بزرگ', warehouse: 'انبار شماره ۲', stock: 3200, price: 15000 },
  { id: 'P-04', brand: 'عسل ایرانکوه', name: 'عسل طبیعی ۵۰۰ گرمی', warehouse: 'انبار موقت', stock: 150, price: 250000 },
  { id: 'P-05', brand: 'زمزم', name: 'نوشابه پرتقالی بطری (پخش گرم)', warehouse: 'موجودی پخش گرم (وانت)', stock: 240, price: 12000 },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'C-01', name: 'سوپرمارکت بهار', type: 'عادی', debt: 1500000, lastOrderDate: 'امروز', totalPurchases: 45000000 },
  { id: 'C-02', name: 'فروشگاه بزرگ شهر', type: 'عمده', debt: 25000000, lastOrderDate: 'امروز', totalPurchases: 850000000 },
  { id: 'C-03', name: 'رستوران گلها', type: 'عادی', debt: 0, lastOrderDate: 'امروز', totalPurchases: 12000000 },
  { id: 'C-04', name: 'عبوری مسیر جاده', type: 'خرید در مسیر', debt: 0, lastOrderDate: 'دیروز', totalPurchases: 4500000 },
];

export const SALES_DATA_CHART = [
  { name: 'فروردین', sales: 400, target: 450 },
  { name: 'اردیبهشت', sales: 450, target: 480 },
  { name: 'خرداد', sales: 520, target: 500 },
  { name: 'تیر', sales: 480, target: 550 },
  { name: 'مرداد', sales: 600, target: 580 },
  { name: 'شهریور', sales: 680, target: 620 },
];
