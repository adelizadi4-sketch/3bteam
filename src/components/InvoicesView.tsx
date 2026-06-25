import { MOCK_INVOICES } from "../mockData";
import { Filter, FilePlus, Search, MoreHorizontal } from "lucide-react";
import { cn } from "../lib/utils";
import { InvoiceStatus, PaymentMethod } from "../types";

const getStatusColor = (status: InvoiceStatus) => {
  switch (status) {
    case 'تحویل شده': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    case 'مرجوعی کامل': return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
    case 'مرجوعی جزئی': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    case 'کسر بارگیری': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    case 'در حال ارسال': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    default: return 'bg-white/10 text-slate-300 border-white/20';
  }
};

const getPaymentColor = (method: PaymentMethod) => {
  switch (method) {
    case 'نقد': return 'text-emerald-400 bg-emerald-500/10';
    case 'چک': return 'text-purple-400 bg-purple-500/10';
    case 'نسیه': return 'text-rose-400 bg-rose-500/10';
    default: return 'text-slate-300 bg-white/10';
  }
};

export function InvoicesView() {
  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">مدیریت فاکتورها</h2>
          <p className="text-slate-400 text-sm mt-1">پیگیری لحظه‌ای صدور تا تسویه فاکتور</p>
        </div>
        <button className="flex items-center space-x-2 space-x-reverse bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm border border-indigo-500/50">
          <FilePlus className="w-4 h-4" />
          <span>صدور فاکتور جدید</span>
        </button>
      </div>

      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex-1 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-white/10 flex flex-wrap gap-4 items-center justify-between bg-black/20">
          <div className="flex items-center bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 w-72">
            <Search className="w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="شماره فاکتور، مشتری یا ویزیتور..." 
              className="bg-transparent border-none outline-none w-full text-sm px-2 text-slate-200 placeholder:text-slate-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center space-x-2 space-x-reverse bg-white/5 border border-white/10 text-slate-300 px-3 py-1.5 rounded-lg text-sm hover:bg-white/10 transition-colors">
              <Filter className="w-4 h-4" />
              <span>فیلترها</span>
            </button>
            <select className="bg-white/5 border border-white/10 text-slate-300 px-3 py-1.5 rounded-lg text-sm outline-none">
              <option className="bg-slate-900">همه وضعیت‌ها</option>
              <option className="bg-slate-900">تحویل شده</option>
              <option className="bg-slate-900">مرجوعی</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-black/20 text-slate-400 font-medium border-b border-white/10">
              <tr>
                <th className="px-4 py-3">شماره / زمان</th>
                <th className="px-4 py-3">مشتری</th>
                <th className="px-4 py-3">ویزیتور / توزیع‌کننده</th>
                <th className="px-4 py-3">مبلغ کل (تومان)</th>
                <th className="px-4 py-3">نحوه تسویه</th>
                <th className="px-4 py-3">وضعیت لحظه‌ای</th>
                <th className="px-4 py-3 text-center">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {MOCK_INVOICES.map((inv) => (
                <tr key={inv.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-200">{inv.id}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{inv.date}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-200">{inv.customerName}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-slate-300">{inv.visitorName}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{inv.driverName}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-200">{inv.totalAmount.toLocaleString()}</div>
                    {inv.discount > 0 && (
                      <div className="text-xs text-emerald-400 mt-0.5">تخفیف: {inv.discount.toLocaleString()}</div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("px-2.5 py-1 rounded-md text-xs font-medium border border-transparent", getPaymentColor(inv.paymentMethod))}>
                      {inv.paymentMethod}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium border", getStatusColor(inv.status))}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button className="p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-white/10 transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
