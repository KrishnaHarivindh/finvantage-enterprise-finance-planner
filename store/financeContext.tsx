
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { FinanceState, FinanceAction } from '../types';
import { financeReducer } from './financeReducer';
import { INITIAL_EXPENSES, INITIAL_BUDGETS, INITIAL_CATEGORIES, INITIAL_INCOME, INITIAL_GOALS, INITIAL_BILLS } from '../data/mockData';

const initialState: FinanceState = {
  expenses: INITIAL_EXPENSES,
  budgets: INITIAL_BUDGETS,
  categories: INITIAL_CATEGORIES,
  totalIncome: INITIAL_INCOME,
  goals: INITIAL_GOALS,
  bills: INITIAL_BILLS
};

interface FinanceContextType {
  state: FinanceState;
  dispatch: React.Dispatch<FinanceAction>;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(financeReducer, initialState);

  return (
    <FinanceContext.Provider value={{ state, dispatch }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
