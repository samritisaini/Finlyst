import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExpenseItem } from './ExpenseItem';
import { type Expense, type Category } from '../types/Expense';
import { Search, Filter } from 'lucide-react';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit: (expense: Expense) => void;
  filter: string;
  onFilterChange: (filter: string) => void;
  selectedCategory: Category | '';
  onCategoryChange: (category: Category | '') => void;
  categories: Category[];
}

export function ExpenseList({
  expenses,
  onDelete,
  onEdit,
  filter,
  onFilterChange,
  selectedCategory,
  onCategoryChange,
  categories
}: ExpenseListProps) {
  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={filter}
              onChange={(e) => onFilterChange(e.target.value)}
              placeholder="Search expenses..."
              className="w-full pl-12 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-primary-400 focus:ring-2 focus:border-transparent bg-white dark:bg-slate-800 shadow-sm"
            />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-slate-400" />
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value as Category || '')}
              className="flex-1 px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-primary-400 focus:ring-2 focus:border-transparent bg-white dark:bg-slate-800 shadow-sm"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Expenses List */}
      <div className="space-y-4">
        <AnimatePresence>
          {expenses.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card p-12 text-center border-4 border-dashed border-slate-200 dark:border-slate-700"
            >
              <div className="text-6xl mb-4 opacity-50">📊</div>
              <h3 className="text-2xl font-bold mb-2">No expenses yet</h3>
              <p>Add your first expense using the form on the left!</p>
            </motion.div>
          ) : (
            expenses.map(expense => (
              <motion.div
                key={expense.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                layout
              >
                <ExpenseItem 
                  expense={expense} 
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {expenses.length > 0 && (
        <div className="card p-6 text-center border-t border-slate-200 dark:border-slate-700 pt-6">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing {expenses.length} of {expenses.length} expenses
          </p>
        </div>
      )}
    </div>
  );
}
