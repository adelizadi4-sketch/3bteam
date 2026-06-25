import { Bell, Search, Menu } from "lucide-react";

export function Header() {
  return (
    <header className="h-16 bg-slate-900/40 backdrop-blur-xl border-b border-white/10 px-6 flex items-center justify-between sticky top-0 z-10 shrink-0">
      <div className="flex items-center text-slate-300 hover:text-white md:hidden">
        <Menu className="w-6 h-6" />
      </div>
      
      <div className="hidden md:flex items-center bg-white/5 rounded-full border border-white/10 px-3 py-2 w-96">
        <Search className="w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="جستجوی مشتری، فاکتور، کالا..." 
          className="bg-transparent border-none outline-none w-full text-sm px-2 text-slate-200 placeholder:text-slate-400"
        />
      </div>

      <div className="flex items-center space-x-4 space-x-reverse">
        <button className="relative p-2 text-slate-300 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-slate-900"></span>
        </button>
        <div className="text-xs font-medium text-slate-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
          امروز: ۲۸ خرداد
        </div>
      </div>
    </header>
  );
}
