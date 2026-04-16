import { type Expense } from '../types/Expense';

export function loadExpenses(): Expense[] {
  try {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveExpenses(expenses: Expense[]): void {
  try {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  } catch (error) {
    console.error('Failed to save expenses:', error);
  }
}
