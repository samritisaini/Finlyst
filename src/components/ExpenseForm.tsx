import React, { useState, useTransition } from 'react';
import { motion } from 'framer-motion';
import { type Expense, type Category } from '../types/Expense';
import { Plus, Edit3, X } from 'lucide-react';

interface ExpenseFormProps {
  onSubmit: (expense: Omit<Expense, 'id'>) => void;
  editingExpense?: Expense | null;
  categories: Category[];
}

export function ExpenseForm({ onSubmit, editingExpense, categories }: ExpenseFormProps) {
  const [amount, setAmount] = useState(editingExpense?.amount.toString() || '');
  const [description, setDescription] = useState(editingExpense?.description || '');
  const [category, setCategory] = useState<Category>(editingExpense?.category as Category || categories[0]!);
  const [date, setDate] = useState(editingExpense?.date || new Date().toISOString().split('T')[0]);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;

    startTransition(() => {
      onSubmit({
        amount: parseFloat(amount),
        description,
        category,
        date,
      });
      setAmount('');
      setDescription('');
      setCategory(categories[0]!);
      setDate(new Date().toISOString().split('T')[0]);
    });
  };

  const handleCancel = () => {
    setAmount('');
    setDescription('');
    setCategory(categories[0]!);
    setDate(new Date().toISOString().split('T')[0]);
    onSubmit({} as any);
  };

  return (
    <motion.div 
      layout
      className="card"
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          {editingExpense ? <Edit3 className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
          {editingExpense ? 'Edit Expense' : 'Add Expense'}
        </h2>
        {editingExpense && (
          <button onClick={handleCancel} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors">
            <X className="w-5 h-5 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Amount</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 bg-white dark:bg-slate-800 shadow-sm transition-all"
            placeholder="$ 0.00"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 bg-white dark:bg-slate-800 shadow-sm transition-all"
            placeholder="What did you spend on?"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 bg-white dark:bg-slate-800 shadow-sm transition-all"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 bg-white dark:bg-slate-800 shadow-sm transition-all"
              required
            />
          </div>
        </div>

        <motion.button
          type="submit"
          disabled={isPending}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full btn btn-primary text-lg font-semibold py-4 shadow-lg hover:shadow-xl"
        >
          {isPending ? 'Saving...' : editingExpense ? 'Update Expense' : 'Add Expense'}
        </motion.button>
      </form>
    </motion.div>
  );
}

