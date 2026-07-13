
import React from 'react';
import { useFinance } from '../store/financeContext';
import { calculateCategoryTotal } from '../utils/calculations';
import BudgetCard from '../components/cards/BudgetCard';
import { Settings2, PlusCircle } from 'lucide-react';

const Budgets: React.FC = () => {
  const { state } = useFinance();

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Budget Planning</h2>
          <p className="text-slate-500 font-medium">Set limits for your monthly spending categories</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all">
            <Settings2 className="w-4 h-4" />
            Manage Categories
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-lg shadow-indigo-100 transition-all">
            <PlusCircle className="w-4 h-4" />
            New Budget Plan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {state.budgets.map((budget) => (
          <BudgetCard
            key={budget.category}
            category={budget.category}
            limit={budget.limit}
            actual={calculateCategoryTotal(state.expenses, budget.category)}
          />
        ))}
      </div>
    </div>
  );
};

export default Budgets;
