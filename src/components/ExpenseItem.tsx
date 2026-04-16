import React from 'react';
import { motion } from 'framer-motion';
import { type Expense } from '../types/Expense';
import { Edit, Trash2 } from 'lucide-react';
import { clsx } from 'clsx';

interface ExpenseItemProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Food: 'from-orange-400 to-orange-500',
  Transport: 'from-blue-400 to-blue-500',
  Entertainment: 'from-purple-400 to-purple-500',
  Shopping: 'from-green-400 to-green-500',
  Bills: 'from-red-400 to-red-500',
  Income: 'from-emerald-400 to-emerald-500',
  Other: 'from-gray-400 to-gray-500'
};

export function ExpenseItem({ expense, onEdit, onDelete }: ExpenseItemProps) {
  const isIncome = expense.category === 'Income';

  return (
    <motion.div 
      layout
      className="card group hover:shadow-xl transition-all border-l-4 border-primary-500 hover:border-primary-400"
      whileHover={{ y: -1 }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${CATEGORY_COLORS[expense.category] || 'from-gray-400 to-gray-500'}`} />
            <span className="font-semibold text-lg">{expense.category}</span>
          </div>
          <h3 className="text-xl font-bold truncate">{expense.description}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{expense.date}</p>
        </div>
        
        <div className="text-right flex-shrink-0">
            <div className={`text-2xl font-bold px-3 py-2 rounded-xl shadow-sm ${
            isIncome 
              ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800' 
              : 'bg-coral-50 dark:bg-coral-900/30 text-coral-700 dark:text-coral-200 border border-coral-200 dark:border-coral-800'
          }`}>
            {isIncome ? '+' : '-'}${expense.amount.toFixed(2)}
          </div>
        </div>

        <div className="opacity-0 group-hover:opacity-100 transition-all flex gap-2 ml-4">
          <button
            onClick={() => onEdit(expense)}
            className="p-3 btn-secondary rounded-xl hover:shadow-md transition-all"
            title="Edit"
          >
            <Edit className="w-5 h-5 text-primary-600" />
          </button>
          <button
            onClick={() => onDelete(expense.id)}
            className="p-3 btn-danger rounded-xl hover:shadow-md transition-all"
            title="Delete"
          >
            <Trash2 className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
