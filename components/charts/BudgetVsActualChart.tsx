
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Expense, Budget } from '../../types';
import { calculateCategoryTotal } from '../../utils/calculations';

interface BudgetVsActualChartProps {
  expenses: Expense[];
  budgets: Budget[];
}

const BudgetVsActualChart: React.FC<BudgetVsActualChartProps> = ({ expenses, budgets }) => {
  const data = budgets.map(b => ({
    name: b.category,
    Budget: b.limit,
    Actual: calculateCategoryTotal(expenses, b.category)
  }));

  return (
    <div className="h-full min-h-[350px] flex flex-col p-6">
      <h3 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider">Budget vs Actual Performance</h3>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            barGap={8}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickFormatter={(val) => `₹${val/1000}k`}
            />
            <Tooltip
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              wrapperStyle={{ paddingBottom: '30px', fontSize: '12px', fontWeight: 600 }}
            />
            <Bar dataKey="Budget" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={24} />
            <Bar dataKey="Actual" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BudgetVsActualChart;
