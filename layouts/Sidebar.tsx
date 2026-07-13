
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ReceiptText, Wallet, PieChart, ShieldCheck, Target, CreditCard } from 'lucide-react';

const Sidebar: React.FC = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Expenses', path: '/expenses', icon: ReceiptText },
    { name: 'Budgets', path: '/budgets', icon: Wallet },
    { name: 'Goals', path: '/goals', icon: Target },
    { name: 'Reports', path: '/reports', icon: PieChart },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-100">
          <ShieldCheck className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">FinVantage</h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2">Connected Accounts</p>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-slate-400" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700">HDFC Bank</p>
              <p className="text-[10px] text-slate-400">**** 4421</p>
            </div>
          </div>
          <button className="w-full py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-colors">
            SYNC NOW
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
