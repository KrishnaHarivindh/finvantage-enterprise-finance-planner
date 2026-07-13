
import React from 'react';
import { Wallet, TrendingUp, TrendingDown, PiggyBank, Sparkles, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useFinance } from '../store/financeContext';
import { calculateTotalExpenses, calculateSavingsRate } from '../utils/calculations';
import { formatCurrency } from '../utils/formatters';
import StatCard from '../components/cards/StatCard';
import ExpensePieChart from '../components/charts/ExpensePieChart';
import ExpenseTable from '../components/tables/ExpenseTable';

const Dashboard: React.FC = () => {
  const { state, dispatch } = useFinance();
  const totalExpenses = calculateTotalExpenses(state.expenses);
  const balance = state.totalIncome - totalExpenses;
  const savingsRate = calculateSavingsRate(state.totalIncome, totalExpenses);

  const recentExpenses = state.expenses.slice(0, 5);

  const handleDelete = (id: string) => dispatch({ type: 'DELETE_EXPENSE', payload: id });
  const toggleBill = (id: string) => dispatch({ type: 'TOGGLE_BILL_STATUS', payload: id });

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Financial Overview</h2>
          <p className="text-slate-500 font-medium">Monitoring your financial wealth in real-time</p>
        </div>
        <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-2xl animate-pulse">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span className="text-sm font-bold text-indigo-700">Insights: Spend on 'Travel' is up 20% vs last week.</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Income" value={formatCurrency(state.totalIncome)} trend={5.2} icon={TrendingUp} color="indigo" />
        <StatCard label="Monthly Spend" value={formatCurrency(totalExpenses)} trend={-2.4} icon={TrendingDown} color="rose" />
        <StatCard label="Available Funds" value={formatCurrency(balance)} trend={1.8} icon={Wallet} color="emerald" />
        <StatCard label="Savings Power" value={`${savingsRate}%`} trend={4.5} icon={PiggyBank} color="amber" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          <ExpenseTable expenses={recentExpenses} onDelete={handleDelete} onEdit={() => {}} />
          
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-500" />
                Upcoming Bills
              </h3>
              <button className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {state.bills.map(bill => (
                <div key={bill.id} className={`p-4 rounded-2xl border transition-all ${bill.status === 'paid' ? 'bg-slate-50 border-slate-100 opacity-60' : 'bg-white border-slate-200 shadow-sm hover:border-indigo-200'}`}>
                   <div className="flex justify-between items-start mb-2">
                     <span className={`text-[10px] font-black uppercase tracking-widest ${bill.status === 'paid' ? 'text-emerald-500' : 'text-amber-500'}`}>
                       {bill.status === 'paid' ? 'Paid' : `Due: ${new Date(bill.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`}
                     </span>
                     <button onClick={() => toggleBill(bill.id)}>
                        {bill.status === 'paid' ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <div className="w-4 h-4 border-2 border-slate-200 rounded-full" />}
                     </button>
                   </div>
                   <p className="text-sm font-bold text-slate-800 truncate">{bill.title}</p>
                   <p className="text-lg font-black text-slate-700">{formatCurrency(bill.amount)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden p-2">
            <ExpensePieChart expenses={state.expenses} categories={state.categories} />
          </div>

          <div className="bg-indigo-600 rounded-[32px] p-8 text-white">
            <h4 className="text-lg font-bold mb-4">Smart Budget Tip</h4>
            <p className="text-indigo-100 text-sm leading-relaxed mb-6">
              You've already spent <span className="font-bold text-white">70%</span> of your 'Food' budget. At this rate, you'll exceed your limit by <span className="font-bold text-white">₹2,400</span>.
            </p>
            <button className="w-full py-3 bg-white text-indigo-600 rounded-2xl text-sm font-bold shadow-lg shadow-indigo-900/20 hover:bg-indigo-50 transition-all">
              Optimize Budget
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
