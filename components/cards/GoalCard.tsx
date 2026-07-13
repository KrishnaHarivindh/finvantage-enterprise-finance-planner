
import React from 'react';
import { formatCurrency } from '../../utils/formatters';
import { SavingsGoal } from '../../types';
import { Target, Calendar, ArrowRight } from 'lucide-react';

interface GoalCardProps {
  goal: SavingsGoal;
}

const GoalCard: React.FC<GoalCardProps> = ({ goal }) => {
  const percentage = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  const remaining = goal.targetAmount - goal.currentAmount;

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div 
            className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner"
            style={{ backgroundColor: `${goal.color}15`, color: goal.color }}
          >
            <Target className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-lg">{goal.name}</h4>
            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
              <Calendar className="w-3 h-3" />
              Target: {new Date(goal.deadline).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
            </div>
          </div>
        </div>
        <button className="p-2 text-slate-300 group-hover:text-indigo-600 group-hover:bg-indigo-50 rounded-xl transition-all">
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-end">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Progress</span>
          <span className="text-lg font-black text-slate-800">{Math.round(percentage)}%</span>
        </div>
        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-1000"
            style={{ width: `${percentage}%`, backgroundColor: goal.color }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
        <div>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Saved</p>
          <p className="font-bold text-slate-800">{formatCurrency(goal.currentAmount)}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Remaining</p>
          <p className="font-bold text-slate-800">{formatCurrency(remaining)}</p>
        </div>
      </div>
    </div>
  );
};

export default GoalCard;
