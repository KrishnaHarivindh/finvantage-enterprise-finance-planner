
import React from 'react';
import { formatCurrency } from '../../utils/formatters';
import { getBudgetStatus } from '../../utils/calculations';
import { Category } from '../../types';
import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

interface BudgetCardProps {
  category: Category;
  limit: number;
  actual: number;
}

const BudgetCard: React.FC<BudgetCardProps> = ({ category, limit, actual }) => {
  const percentage = Math.min((actual / limit) * 100, 100);
  const status = getBudgetStatus(actual, limit);
  const remaining = limit - actual;

  const statusConfigs = {
    healthy: {
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700',
      icon: CheckCircle2,
      label: 'On Track'
    },
    warning: {
      color: 'bg-amber-500',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-700',
      icon: AlertTriangle,
      label: 'Near Limit'
    },
    over: {
      color: 'bg-rose-500',
      bgColor: 'bg-rose-50',
      textColor: 'text-rose-700',
      icon: XCircle,
      label: 'Over Budget'
    }
  };

  const config = statusConfigs[status];

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition-all hover:border-slate-300">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-lg font-bold text-slate-800">{category}</h4>
          <p className="text-xs text-slate-500">Limit: {formatCurrency(limit)}</p>
        </div>
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${config.bgColor} ${config.textColor}`}>
          <config.icon className="w-3.5 h-3.5" />
          {config.label}
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-slate-600">{formatCurrency(actual)} spent</span>
          <span className="text-slate-400">{Math.round((actual / limit) * 100)}%</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${config.color}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <span className="text-xs text-slate-500 font-medium">Remaining</span>
        <span className={`text-sm font-bold ${remaining < 0 ? 'text-rose-600' : 'text-slate-700'}`}>
          {remaining < 0 ? `-${formatCurrency(Math.abs(remaining))}` : formatCurrency(remaining)}
        </span>
      </div>
    </div>
  );
};

export default BudgetCard;
