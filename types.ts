
export type Category = 'Food' | 'Rent' | 'Travel' | 'Education' | 'Utilities' | 'Entertainment' | 'Shopping' | 'Health' | 'Misc';

export interface Expense {
  id: string;
  title: string;
  category: Category;
  amount: number;
  date: string;
  paymentMethod: 'Credit Card' | 'Cash' | 'UPI' | 'Bank Transfer';
  notes?: string;
  isRecurring?: boolean;
}

export interface Budget {
  category: Category;
  limit: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  color: string;
}

export interface Bill {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending';
  category: Category;
}

export interface FinanceState {
  expenses: Expense[];
  budgets: Budget[];
  categories: Category[];
  totalIncome: number;
  goals: SavingsGoal[];
  bills: Bill[];
}

export type FinanceAction =
  | { type: 'ADD_EXPENSE'; payload: Expense }
  | { type: 'UPDATE_EXPENSE'; payload: Expense }
  | { type: 'DELETE_EXPENSE'; payload: string }
  | { type: 'UPDATE_BUDGET'; payload: Budget }
  | { type: 'SET_INCOME'; payload: number }
  | { type: 'ADD_GOAL'; payload: SavingsGoal }
  | { type: 'UPDATE_GOAL'; payload: SavingsGoal }
  | { type: 'DELETE_GOAL'; payload: string }
  | { type: 'TOGGLE_BILL_STATUS'; payload: string };
