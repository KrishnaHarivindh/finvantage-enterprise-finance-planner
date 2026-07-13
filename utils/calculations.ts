
import { Expense, Budget, Category } from '../types';

export const calculateTotalExpenses = (expenses: Expense[]): number => {
  return expenses.reduce((sum, e) => sum + e.amount, 0);
};

export const calculateCategoryTotal = (expenses: Expense[], category: Category): number => {
  return expenses
    .filter(e => e.category === category)
    .reduce((sum, e) => sum + e.amount, 0);
};

export const calculateSavingsRate = (income: number, expenses: number): number => {
  if (income <= 0) return 0;
  const savings = income - expenses;
  return Math.round((savings / income) * 100);
};

export const getBudgetStatus = (actual: number, limit: number) => {
  const ratio = actual / limit;
  if (ratio >= 1) return 'over';
  if (ratio >= 0.8) return 'warning';
  return 'healthy';
};
