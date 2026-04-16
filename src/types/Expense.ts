export interface Expense {
  id: string;
  amount: number;
  description: string;
  category: string;
  date: string; // YYYY-MM-DD
}

export type Category = 
  | 'Food'
  | 'Transport' 
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Income'
  | 'Other';
