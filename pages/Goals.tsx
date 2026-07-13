
import React from 'react';
import { useFinance } from '../store/financeContext';
import GoalCard from '../components/cards/GoalCard';
import { Target, PlusCircle, TrendingUp, Trophy } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const Goals: React.FC = () => {
  const { state } = useFinance();
  
  const totalSaved = state.goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalTarget = state.goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const overallProgress = Math.round((totalSaved / totalTarget) * 100);

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Savings Goals</h2>
          <p className="text-slate-500 font-medium">Turn your dreams into achievable targets</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-sm font-bold shadow-xl shadow-indigo-100 transition-all active:scale-95">
          <PlusCircle className="w-5 h-5" />
          Create New Goal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {state.goals.map(goal => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 rounded-[32px] p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-white/10 rounded-xl">
                  <TrendingUp className="w-5 h-5 text-indigo-300" />
                </div>
                <h3 className="font-bold text-lg">Overall Progress</h3>
              </div>
              
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-32 h-32 border-8 border-indigo-500/20 rounded-full relative">
                   <div className="text-3xl font-black">{overallProgress}%</div>
                   <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle 
                        cx="64" cy="64" r="56" 
                        fill="transparent" 
                        stroke="currentColor" 
                        strokeWidth="8" 
                        strokeDasharray="351.85" 
                        strokeDashoffset={351.85 * (1 - overallProgress/100)}
                        className="text-indigo-400 transition-all duration-1000"
                      />
                   </svg>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Total Saved</span>
                  <span className="font-bold">{formatCurrency(totalSaved)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Total Targets</span>
                  <span className="font-bold">{formatCurrency(totalTarget)}</span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500 rounded-full blur-[80px] opacity-20"></div>
          </div>

          <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-emerald-500 rounded-2xl">
                <Trophy className="text-white w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-emerald-900">Achievement Locked!</h4>
                <p className="text-xs text-emerald-700">You're in the top 5% of savers.</p>
              </div>
            </div>
            <p className="text-xs text-emerald-600 leading-relaxed font-medium">
              You have consistently hit your monthly savings targets for 4 months in a row. Keep it up to unlock the "Master Planner" badge!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Goals;
