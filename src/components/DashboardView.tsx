import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { SALES_DATA_CHART } from '../mockData';
import { ArrowUpRight, ArrowDownRight, PackageCheck, Wallet, ReceiptText, Users } from 'lucide-react';

export function DashboardView() {
  const stats = [
    { title: 'فروش روزانه (تومان)', value: '۸۵,۴۰۰,۰۰۰', change: '+12.5%', isUp: true, icon: Wallet, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { title: 'فاکتورهای امروز', value: '۴۷', change: '۵ فاکتور مرجوعی', isUp: false, icon: ReceiptText, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { title: 'ویزیتورهای فعال', value: '۸ / ۸', change: 'همه حاضر', isUp: true, icon: Users, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { title: 'موجودی انبارها', value: '۴,۵۶۰', change: '-2.1%', isUp: false, icon: PackageCheck, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">داشبورد مدیریتی</h2>
        <p className="text-slate-400 text-sm mt-1">خلاصه وضعیت عملکرد امروز شرکت پخش</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-slate-400 text-xs font-medium">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-white mt-2">{stat.value}</h3>
                </div>
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center text-xs">
                {stat.isUp ? (
                  <ArrowUpRight className="w-3 h-3 text-emerald-400 me-1" />
                ) : (
                  <ArrowDownRight className="w-3 h-3 text-rose-400 me-1" />
                )}
                <span className={stat.isUp ? 'text-emerald-400 font-medium' : 'text-rose-400 font-medium'}>
                  {stat.change}
                </span>
                <span className="text-slate-500 ms-1">نسبت به دیروز</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-white">روند فروش و تارگت (میلیون تومان)</h3>
              <p className="text-xs text-slate-400 mt-1">نمودار عملکرد ۶ ماهه اخیر</p>
            </div>
            <select className="text-xs border border-white/10 rounded-md bg-white/5 text-slate-300 p-1 outline-none">
              <option>سال ۱۴۰۲</option>
              <option>سال ۱۴۰۱</option>
            </select>
          </div>
          <div className="h-72" style={{ direction: 'ltr' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_DATA_CHART} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dx={-10} />
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(15, 23, 42, 0.9)', color: '#fff', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="sales" name="فروش واقعی" stroke="#818cf8" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="target" name="تارگت فروش" stroke="#475569" strokeDasharray="5 5" fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-white mb-4">وضعیت ناوگان توزیع</h3>
          <div className="space-y-4">
            <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex justify-between items-center">
              <div>
                <p className="text-sm font-medium text-slate-200">پیکان وانت (۷ دستگاه)</p>
                <p className="text-xs text-slate-400 mt-1">۵ در مسیر، ۲ در انبار</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
            </div>
            <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex justify-between items-center">
              <div>
                <p className="text-sm font-medium text-slate-200">نیسان وانت (۱ دستگاه)</p>
                <p className="text-xs text-slate-400 mt-1">۱ در مسیر شهرستان</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
            </div>
            <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex justify-between items-center">
              <div>
                <p className="text-sm font-medium text-slate-200">سواری توزیع (۲ دستگاه)</p>
                <p className="text-xs text-slate-400 mt-1">۲ آماده بارگیری</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <button className="w-full mt-4 py-2 text-sm text-indigo-400 font-medium border border-indigo-500/20 bg-indigo-500/10 hover:bg-indigo-500/20 rounded-lg transition-colors">
            مشاهده نقشه لحظه‌ای
          </button>
        </div>
      </div>
    </div>
  );
}
