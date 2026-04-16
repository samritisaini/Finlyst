import { type Expense, type Category } from '../types/Expense';
import { format, parseISO } from 'date-fns';

export function getTotal(expenses: Expense[], type: 'income' | 'expense' | 'balance'): number {
  const total = expenses.reduce((sum, expense) => {
    if (expense.category === 'Income') return sum + expense.amount;
    return sum - expense.amount;
  }, 0);
  
  switch (type) {
    case 'income':
      return expenses.filter(e => e.category === 'Income').reduce((sum, e) => sum + e.amount, 0);
    case 'expense':
      return expenses.filter(e => e.category !== 'Income').reduce((sum, e) => sum + e.amount, 0);
    case 'balance':
    default:
      return total;
  }
}

export function getCategoryTotals(expenses: Expense[]): Record<Category, number> {
  const totals: Record<Category, number> = {
    Food: 0,
    Transport: 0,
    Entertainment: 0,
    Shopping: 0,
    Bills: 0,
    Income: 0,
    Other: 0
  };

  for (const expense of expenses) {
    if (totals[expense.category as Category] !== undefined) {
      totals[expense.category as Category] += expense.amount;
    }
  }

  return totals;
}

export function getExpensesByMonth(expenses: Expense[]): Record<string, number> {
  const monthly: Record<string, number> = {};
  for (const expense of expenses) {
    const date = parseISO(expense.date);
    const monthKey = format(date, 'MMM yyyy');
    monthly[monthKey] = (monthly[monthKey] || 0) + expense.amount;
  }
  return monthly;
}
