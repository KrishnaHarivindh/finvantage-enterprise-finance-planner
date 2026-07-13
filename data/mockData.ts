
import { Expense, Budget, Category, SavingsGoal, Bill } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  'Food', 'Rent', 'Travel', 'Education', 'Utilities', 'Entertainment', 'Shopping', 'Health', 'Misc'
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: '1', title: 'Monthly Rent', category: 'Rent', amount: 25000, date: '2024-05-01', paymentMethod: 'Bank Transfer', isRecurring: true },
  { id: '2', title: 'Zomato Dinner', category: 'Food', amount: 1200, date: '2024-05-02', paymentMethod: 'UPI' },
  { id: '3', title: 'Electricity Bill', category: 'Utilities', amount: 3500, date: '2024-05-05', paymentMethod: 'UPI', isRecurring: true },
  { id: '4', title: 'Petrol Refill', category: 'Travel', amount: 2000, date: '2024-05-06', paymentMethod: 'Credit Card' },
  { id: '5', title: 'React Course', category: 'Education', amount: 4999, date: '2024-05-07', paymentMethod: 'Credit Card' },
  { id: '7', title: 'Grocery Run', category: 'Food', amount: 4500, date: '2024-05-10', paymentMethod: 'UPI' },
  { id: '11', title: 'Flight to Goa', category: 'Travel', amount: 12000, date: '2024-05-20', paymentMethod: 'Credit Card' },
];

export const INITIAL_BUDGETS: Budget[] = [
  { category: 'Food', limit: 8000 },
  { category: 'Rent', limit: 25000 },
  { category: 'Travel', limit: 5000 },
  { category: 'Education', limit: 6000 },
  { category: 'Utilities', limit: 5000 },
  { category: 'Entertainment', limit: 3000 },
  { category: 'Shopping', limit: 5000 },
  { category: 'Health', limit: 4000 },
  { category: 'Misc', limit: 2000 },
];

export const INITIAL_GOALS: SavingsGoal[] = [
  { id: 'g1', name: 'Emergency Fund', targetAmount: 200000, currentAmount: 85000, deadline: '2025-12-31', color: '#4f46e5' },
  { id: 'g2', name: 'New Tesla Model 3', targetAmount: 4500000, currentAmount: 120000, deadline: '2026-06-30', color: '#10b981' },
  { id: 'g3', name: 'Euro Trip', targetAmount: 300000, currentAmount: 45000, deadline: '2024-10-15', color: '#f59e0b' }
];

export const INITIAL_BILLS: Bill[] = [
  { id: 'b1', title: 'Internet (Jio Fiber)', amount: 999, dueDate: '2024-05-25', status: 'pending', category: 'Utilities' },
  { id: 'b2', title: 'Netflix Premium', amount: 649, dueDate: '2024-05-28', status: 'pending', category: 'Entertainment' },
  { id: 'b3', title: 'Car Insurance', amount: 15000, dueDate: '2024-05-15', status: 'paid', category: 'Travel' }
];

export const INITIAL_INCOME = 120000;
