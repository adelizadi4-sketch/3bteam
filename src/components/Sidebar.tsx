import { cn } from "../lib/utils";
import { 
  LayoutDashboard, 
  Receipt, 
  Users, 
  Package, 
  Store, 
  Settings, 
  Truck
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'داشبورد مدیریت', icon: LayoutDashboard },
    { id: 'invoices', label: 'فاکتورها و فروش', icon: Receipt },
    { id: 'staff', label: 'پرسنل و ویزیتورها', icon: Users },
    { id: 'inventory', label: 'انبار و کالاها', icon: Package },
    { id: 'customers', label: 'مشتریان و بدهی‌ها', icon: Store },
    { id: 'fleet', label: 'ناوگان توزیع', icon: Truck },
    { id: 'settings', label: 'تنظیمات سیستم', icon: Settings },
  ];

  return (
    <aside className="w-64 flex flex-col gap-4 p-6 shrink-0 h-screen sticky top-0 z-10 transition-all duration-300">
      
      <div className="flex flex-col mb-2">
        <h1 className="text-xl font-bold tracking-tight bg-gradient-to-l from-white to-slate-400 bg-clip-text text-transparent">
          پخش مواد غذایی برادران ۳
        </h1>
        <div className="flex flex-wrap gap-1 mt-1 text-[10px] text-slate-400 font-medium uppercase tracking-wider">
          <span>زمزم</span>
          <span className="opacity-30">|</span>
          <span>بهنوش</span>
          <span className="opacity-30">|</span>
          <span>اشی‌مشی</span>
          <span className="opacity-30">|</span>
          <span>عسل ایرانکوه</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-2 overflow-y-auto">
        <div className="p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
          <p className="text-[10px] text-slate-400 uppercase mb-3">منوی اصلی</p>
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center space-x-3 space-x-reverse px-3 py-2 rounded-lg text-sm transition-colors",
                    isActive 
                      ? "bg-white/10 text-white font-medium" 
                      : "hover:bg-white/5 text-slate-400"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
      
      <div className="mt-auto p-4 bg-emerald-500/10 backdrop-blur-md rounded-2xl border border-emerald-500/20">
        <p className="text-xs text-emerald-400 font-bold mb-1">تارگت تیمی ماهانه</p>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 w-[72%]"></div>
        </div>
        <p className="text-[10px] text-emerald-300/70 mt-2">۷۲٪ از ۳.۵ میلیارد تومان محقق شده</p>
      </div>
    </aside>
  );
}
