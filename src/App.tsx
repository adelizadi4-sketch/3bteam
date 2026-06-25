/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { InvoicesView } from './components/InvoicesView';
import { StaffView } from './components/StaffView';
import { Users, Store, Package } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'invoices':
        return <InvoicesView />;
      case 'staff':
        return <StaffView />;
      case 'customers':
        return (
          <div className="p-6 flex flex-col items-center justify-center h-full text-slate-400">
            <Store className="w-16 h-16 text-slate-500 mb-4 opacity-50" />
            <h2 className="text-xl font-bold text-white">بخش مشتریان و پنل اپلیکیشن مشتری</h2>
            <p className="mt-2 text-sm text-center max-w-md">این بخش شامل لیست ۵۰۰ مشتری عادی، ۱۰ مشتری عمده و مدیریت بدهی‌ها می‌باشد. پنل مستقل سفارش مشتریان در فاز بعدی پیاده‌سازی خواهد شد.</p>
          </div>
        );
      case 'inventory':
        return (
          <div className="p-6 flex flex-col items-center justify-center h-full text-slate-400">
            <Package className="w-16 h-16 text-slate-500 mb-4 opacity-50" />
            <h2 className="text-xl font-bold text-white">مدیریت انبارها و موجودی پخش گرم</h2>
            <p className="mt-2 text-sm text-center max-w-md">مدیریت ۳ انبار اصلی و موجودی لحظه‌ای بارگیری شده در وانت‌ها (پخش گرم) برندهای زمزم، بهنوش، اشی‌مشی و عسل ایرانکوه.</p>
          </div>
        );
      default:
        return (
          <div className="p-6 flex flex-col items-center justify-center h-full text-slate-500">
            <h2 className="text-xl font-bold text-slate-300">در حال توسعه...</h2>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[150px] rounded-full pointer-events-none"></div>
      
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden z-10">
        <Header />
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
