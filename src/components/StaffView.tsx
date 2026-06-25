import { MOCK_STAFF } from "../mockData";
import { UserCheck, UserX, TrendingUp, DollarSign } from "lucide-react";
import { cn } from "../lib/utils";

export function StaffView() {
  return (
    <div className="p-6 h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white tracking-tight">عملکرد پرسنل و محاسبه پورسانت</h2>
        <p className="text-slate-400 text-sm mt-1">بررسی تارگت‌های فروش، مرجوعی‌ها و درآمد ویزیتورها</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {MOCK_STAFF.map((staff) => {
          const isDriverOnly = staff.role === 'راننده توزیع';
          const netSales = staff.realizedSales - staff.returns;
          const progress = staff.target > 0 ? Math.min(100, Math.round((netSales / staff.target) * 100)) : 0;
          const commission = netSales * staff.commissionRate;

          return (
            <div key={staff.id} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-sm hover:bg-white/10 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                
                {/* Profile & Role */}
                <div className="flex items-center gap-4 min-w-[250px]">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 border border-white/10">
                    <UserCheck className={cn("w-6 h-6", staff.attendance === 'حاضر' ? 'text-emerald-400' : 'text-slate-500')} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{staff.name}</h3>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">{staff.role}</p>
                    <span className={cn(
                      "inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-bold border",
                      staff.attendance === 'حاضر' ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : 
                      staff.attendance === 'مرخصی' ? "bg-amber-500/20 text-amber-400 border-amber-500/30" : "bg-rose-500/20 text-rose-400 border-rose-500/30"
                    )}>
                      وضعیت: {staff.attendance}
                    </span>
                  </div>
                </div>

                {/* Sales Progress */}
                {!isDriverOnly && (
                  <div className="flex-1 max-w-2xl">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400 font-medium">پیشرفت ماهانه نسبت به تارگت</span>
                      <span className="font-bold text-white">{progress}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2.5 mb-2 overflow-hidden">
                      <div 
                        className={cn("h-2.5 rounded-full transition-all duration-500", progress >= 100 ? "bg-emerald-500" : progress >= 75 ? "bg-indigo-500" : "bg-amber-500")}
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>فروش خالص: {netSales.toLocaleString()} تومان</span>
                      <span>تارگت: {staff.target.toLocaleString()} تومان</span>
                    </div>
                  </div>
                )}

                {/* Financials & Commission */}
                <div className="flex items-center gap-6 min-w-[200px]">
                  {!isDriverOnly && (
                    <>
                      <div className="text-left">
                        <p className="text-xs text-slate-400">مرجوعی ماه</p>
                        <p className="font-medium text-rose-400 text-sm mt-0.5">{staff.returns.toLocaleString()}</p>
                      </div>
                      <div className="h-10 w-px bg-white/10 hidden md:block"></div>
                      <div className="text-left bg-emerald-500/10 px-3 py-2 rounded-lg border border-emerald-500/20">
                        <p className="text-[11px] text-emerald-400 font-medium mb-0.5">پورسانت محاسبه شده</p>
                        <p className="font-bold text-emerald-400 text-lg">{commission.toLocaleString()} <span className="text-xs font-normal">تومان</span></p>
                      </div>
                    </>
                  )}
                  {isDriverOnly && (
                    <div className="text-slate-400 text-sm">
                      حقوق ثابت + کرایه بر اساس مسیر
                    </div>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
