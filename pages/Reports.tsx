
import React from 'react';
import { useFinance } from '../store/financeContext';
import BudgetVsActualChart from '../components/charts/BudgetVsActualChart';
import ExpensePieChart from '../components/charts/ExpensePieChart';
import { formatCurrency } from '../utils/formatters';
import { calculateTotalExpenses } from '../utils/calculations';
import { FileDown, CalendarDays } from 'lucide-react';

const Reports: React.FC = () => {
  const { state } = useFinance();
  const total = calculateTotalExpenses(state.expenses);

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Analytics & Reports</h2>
          <p className="text-slate-500 font-medium">Deep dive into your financial behavioral patterns</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700">
            <CalendarDays className="w-4 h-4 text-slate-400" />
            Current Month: May 2024
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-sm font-semibold shadow-lg transition-all">
            <FileDown className="w-4 h-4" />
            Generate PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden min-h-[450px]">
          <BudgetVsActualChart expenses={state.expenses} budgets={state.budgets} />
        </div>
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden min-h-[450px]">
          <ExpensePieChart expenses={state.expenses} categories={state.categories} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-100">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8 h-full">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Smart Analysis Report</h3>
              <p className="text-indigo-100 max-w-md">Based on your spending this month, you are projected to save {formatCurrency(state.totalIncome - total)} if patterns continue.</p>
              <div className="flex gap-4 pt-4">
                <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20">
                  <p className="text-[10px] uppercase font-bold text-indigo-200 mb-1">Top Expense Category</p>
                  <p className="text-lg font-bold">Rent & Utilities</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20">
                  <p className="text-[10px] uppercase font-bold text-indigo-200 mb-1">Potential Savings</p>
                  <p className="text-lg font-bold">₹12,400</p>
                </div>
              </div>
            </div>
            <div className="flex-shrink-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center">
              <p className="text-xs uppercase font-black text-indigo-100 mb-2">Spending Score</p>
              <div className="text-5xl font-black mb-2 tracking-tighter">84<span className="text-lg opacity-60">/100</span></div>
              <p className="text-xs font-bold text-emerald-400">Excellent Performance</p>
            </div>
          </div>
          {/* Decorative backgrounds */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-3xl -mr-20 -mt-20 opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-400 rounded-full blur-3xl -ml-20 -mb-20 opacity-30"></div>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-8 flex flex-col justify-center gap-6 shadow-sm">
           <div>
             <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Category Breakdown</h4>
             <p className="text-2xl font-black text-slate-800">Month-on-Month</p>
           </div>
           <div className="space-y-4">
              {[
                { label: 'Fixed Costs', value: 70, color: 'bg-indigo-600' },
                { label: 'Variable Costs', value: 20, color: 'bg-amber-500' },
                { label: 'Leisure & Luxury', value: 10, color: 'bg-rose-500' },
              ].map(item => (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-600">{item.label}</span>
                    <span className="text-slate-800">{item.value}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color}`} style={{ width: `${item.value}%` }}></div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
