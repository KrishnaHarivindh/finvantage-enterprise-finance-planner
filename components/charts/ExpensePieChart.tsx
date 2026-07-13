
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Expense, Category } from '../../types';
import { calculateCategoryTotal } from '../../utils/calculations';

interface ExpensePieChartProps {
  expenses: Expense[];
  categories: Category[];
}

const COLORS = [
  '#4f46e5', '#10b981', '#f59e0b', '#ef4444',
  '#8b5cf6', '#ec4899', '#06b6d4', '#f97316', '#64748b'
];

const ExpensePieChart: React.FC<ExpensePieChartProps> = ({ expenses, categories }) => {
  const data = categories
    .map((cat) => ({
      name: cat,
      value: calculateCategoryTotal(expenses, cat)
    }))
    .filter(item => item.value > 0);

  return (
    <div className="h-full min-h-[300px] flex flex-col">
      <h3 className="text-sm font-bold text-slate-800 mb-4 px-6 pt-6">Expenses by Category</h3>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              formatter={(value: number) => [`₹${value}`, 'Amount']}
            />
            <Legend
              layout="vertical"
              verticalAlign="middle"
              align="right"
              iconType="circle"
              wrapperStyle={{ paddingLeft: '20px', fontSize: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExpensePieChart;
