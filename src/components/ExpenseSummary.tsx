import React from 'react';
import { motion } from 'framer-motion';
import { type Expense } from '../types/Expense';
import { getTotal } from '../utils/calculations';
import { DollarSign, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { clsx } from 'clsx';

interface ExpenseSummaryProps {
  expenses: Expense[];
}

const ICONS = {
  balance: DollarSign,
  income: TrendingUp,
  expense: TrendingDown
};

export function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const balance = getTotal(expenses, 'balance');
  const income = getTotal(expenses, 'income');
  const expenseTotal = getTotal(expenses, 'expense');

  const stats = [
    { label: 'Total Balance', value: balance, type: 'balance' as const },
    { label: 'Total Income', value: income, type: 'income' as const },
    { label: 'Total Expenses', value: expenseTotal, type: 'expense' as const }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map(({ label, value, type }) => {
        const Icon = ICONS[type];
        const isPositive = type === 'income' || (type === 'balance' && value >= 0);
        
        return (
  <motion.div
            key={label}
            className="card p-8 text-center group hover:shadow-2xl border border-slate-200 dark:border-slate-700 transition-all bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900"
            whileHover={{ scale: 1.03 }}
          >
        <div className={`w-16 h-16 mx-auto mb-4 p-4 rounded-2xl shadow-lg ${
          type === 'income' ? 'bg-emerald-500 hover:bg-emerald-600' :
          type === 'balance' ? 'bg-primary-500 hover:bg-primary-600' :
          'bg-coral-500 hover:bg-coral-600'
        } transition-all`}>
          <Icon className="w-8 h-8 text-white mx-auto" />
        </div>
            <div className="text-3xl font-bold mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              ${Math.abs(value).toFixed(2)}
            </div>
            <div className={`text-sm font-semibold px-3 py-2 rounded-xl shadow-sm inline-block ${
              isPositive 
                ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800' 
                : 'bg-coral-50 dark:bg-coral-900/30 text-coral-700 dark:text-coral-200 border border-coral-200 dark:border-coral-800'
            }`}>
              {label}
            </div>
          </motion.div>
        );
      })}

      {/* Recent Activity */}
      <motion.div 
        className="md:col-span-3 card p-8"
        initial={{ height: 0 }}
        animate={{ height: 'auto' }}
      >
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <Activity className="w-8 h-8" />
          Recent Activity
        </h3>
        {expenses.slice(-5).reverse().map(expense => (
          <div key={expense.id} className="flex items-center justify-between py-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
            <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-700 shadow-sm flex items-center justify-center border border-slate-200 dark:border-slate-600">
          {expense.category.slice(0, 1)}
        </div>
              <div>
                <p className="font-medium">{expense.description}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{expense.date}</p>
              </div>
            </div>
            <span className={`font-bold text-lg px-3 py-1 rounded-xl shadow-sm ${
              expense.category === 'Income' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-200 dark:border-emerald-800' : 'bg-coral-50 text-coral-700 border border-coral-200 dark:bg-coral-900/30 dark:text-coral-200 dark:border-coral-800'
            }`}>
              {expense.category === 'Income' ? '+' : '-'}${expense.amount.toFixed(2)}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
