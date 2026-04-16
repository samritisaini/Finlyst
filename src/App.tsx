import React, { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from './components/ThemeToggle';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseSummary } from './components/ExpenseSummary';
import { CategoryChart } from './components/CategoryChart';
import { type Expense } from '../types/Expense';
import { loadExpenses, saveExpenses } from './utils/localStorage';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

const CATEGORIES = [
  'Food',
  'Transport',
  'Entertainment',
  'Shopping',
  'Bills',
  'Income',
  'Other'
] as const;

type Category = typeof CATEGORIES[number];

export function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filter, setFilter] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | ''>('');
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState('list');

  useEffect(() => {
    const loaded = loadExpenses();
    setExpenses(loaded);
    const savedDark = localStorage.getItem('darkMode') === 'true';
    setIsDark(savedDark);
  }, []);

  useEffect(() => {
    saveExpenses(expenses);
    localStorage.setItem('darkMode', isDark.toString());
  }, [expenses, isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = { 
      ...expense, 
      id: Date.now().toString(),
      date: new Date(expense.date).toISOString().split('T')[0]
    };
    setExpenses(prev => [...prev, newExpense]);
    setEditingExpense(null);
  };

  const updateExpense = (id: string, updates: Partial<Expense>) => {
    setExpenses(prev => prev.map(exp => 
      exp.id === id ? { ...exp, ...updates } : exp
    ));
    setEditingExpense(null);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };

  const filteredExpenses = expenses.filter(exp => {
    const matchesSearch = exp.description.toLowerCase().includes(filter.toLowerCase());
    const matchesCategory = !selectedCategory || exp.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <div className={`min-h-screen ${isDark ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-all duration-500 p-6 md:p-8`}>
        <motion.header 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">
              Expense Tracker
            </h1>
            <div className="flex items-center gap-4">
              <ThemeToggle />
            </div>
          </div>
        </motion.header>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Form Column */}
          <motion.div 
            layout
            className="lg:col-span-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <ExpenseForm 
              onSubmit={addExpense}
              editingExpense={editingExpense}
              categories={CATEGORIES}
            />
          </motion.div>

          {/* Main Content */}
          <motion.div className="lg:col-span-3 space-y-6">
            {/* Tabs */}
            <div className="flex bg-white dark:bg-slate-800 shadow-sm rounded-xl p-1 border border-slate-200 dark:border-slate-700">
              {(['list', 'summary', 'chart'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-300 hover:text-blue-600'
                  }`}
                >
                  {tab === 'list' ? 'Expenses' : tab === 'summary' ? 'Summary' : 'Chart'}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'list' && (
                <motion.div
                  key="list"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <ExpenseList
                    expenses={filteredExpenses}
                    onDelete={deleteExpense}
                    onEdit={setEditingExpense}
                    filter={filter}
                    onFilterChange={setFilter}
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                    categories={CATEGORIES}
                  />
                </motion.div>
              )}

              {activeTab === 'summary' && (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <ExpenseSummary expenses={filteredExpenses} />
                </motion.div>
              )}

              {activeTab === 'chart' && (
                <motion.div
                  key="chart"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <CategoryChart expenses={filteredExpenses} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;

