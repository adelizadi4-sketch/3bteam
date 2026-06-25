export type PaymentMethod = 'نقد' | 'چک' | 'کارتخوان' | 'حواله' | 'نسیه' | 'ترکیبی';
export type InvoiceStatus = 'تحویل شده' | 'مرجوعی کامل' | 'مرجوعی جزئی' | 'کسر بارگیری' | 'در حال ارسال';

export interface Invoice {
  id: string;
  date: string;
  customerName: string;
  visitorName: string;
  driverName: string;
  totalAmount: number;
  paidAmount: number;
  discount: number;
  paymentMethod: PaymentMethod;
  status: InvoiceStatus;
}

export interface Staff {
  id: string;
  name: string;
  role: 'ویزیتور حضوری' | 'ویزیتور تلفنی' | 'راننده توزیع' | 'راننده-فروشنده';
  target: number;
  realizedSales: number;
  returns: number;
  commissionRate: number;
  attendance: 'حاضر' | 'غایب' | 'مرخصی';
}

export interface Product {
  id: string;
  brand: 'زمزم' | 'بهنوش' | 'اشی مشی' | 'عسل ایرانکوه';
  name: string;
  warehouse: 'انبار مرکزی' | 'انبار شماره ۲' | 'انبار موقت' | 'موجودی پخش گرم (وانت)';
  stock: number;
  price: number;
}

export interface Customer {
  id: string;
  name: string;
  type: 'عادی' | 'عمده' | 'خرید مستقیم از کامیون' | 'خرید در مسیر';
  debt: number;
  lastOrderDate: string;
  totalPurchases: number;
}
