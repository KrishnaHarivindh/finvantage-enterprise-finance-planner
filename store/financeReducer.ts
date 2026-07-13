
import { FinanceState, FinanceAction } from '../types';

export const financeReducer = (state: FinanceState, action: FinanceAction): FinanceState => {
  switch (action.type) {
    case 'ADD_EXPENSE':
      return { ...state, expenses: [action.payload, ...state.expenses] };
    case 'UPDATE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.map(e => e.id === action.payload.id ? action.payload : e)
      };
    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter(e => e.id !== action.payload)
      };
    case 'UPDATE_BUDGET':
      return {
        ...state,
        budgets: state.budgets.map(b => b.category === action.payload.category ? action.payload : b)
      };
    case 'SET_INCOME':
      return { ...state, totalIncome: action.payload };
    case 'ADD_GOAL':
      return { ...state, goals: [...state.goals, action.payload] };
    case 'UPDATE_GOAL':
      return {
        ...state,
        goals: state.goals.map(g => g.id === action.payload.id ? action.payload : g)
      };
    case 'DELETE_GOAL':
      return {
        ...state,
        goals: state.goals.filter(g => g.id !== action.payload)
      };
    case 'TOGGLE_BILL_STATUS':
      return {
        ...state,
        bills: state.bills.map(b => 
          b.id === action.payload 
            ? { ...b, status: b.status === 'paid' ? 'pending' : 'paid' } 
            : b
        )
      };
    default:
      return state;
  }
};
