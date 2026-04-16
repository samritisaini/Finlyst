import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip,
  Legend 
} from 'recharts';
import { motion } from 'framer-motion';
import { type Expense } from '../types/Expense';
import { getCategoryTotals } from '../utils/calculations';

const COLORS = [
  '#f97316', // orange (Food)
  '#3b82f6', // blue (Transport)
  '#8b5cf6', // purple (Entertainment)
  '#22c55e', // green (Shopping)
  '#ef4444', // red (Bills)
  '#10b981', // emerald (Income)
  '#6b7280'  // gray (Other)
];

interface CategoryChartProps {
  expenses: Expense[];
}

export function CategoryChart({ expenses }: CategoryChartProps) {
  const categoryData = Object.entries(getCategoryTotals(expenses))
    .filter(([_, value]) => value > 0)
    .map(([name, value], index) => ({
      name,
      value,
      fill: COLORS[index % COLORS.length]
    }));

  return (
    <motion.div className="card p-8 h-[500px] shadow-2xl border-t-4 border-primary-500">
      <h3 className="text-2xl font-bold mb-8 text-center text-slate-700 dark:text-slate-200">Spending by Category</h3>
      
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={categoryData}
            cx="50%"
            cy="50%"
            outerRadius={120}
            dataKey="value"
            nameKey="name"
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
          >
            {categoryData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {categoryData.map(({ name, value, fill }, index) => (
          <div key={name} className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 shadow-sm hover:shadow-md transition-all border border-slate-200/50 dark:border-slate-700/50">
            <div 
              className="w-4 h-4 rounded-full shadow-sm"
              style={{ backgroundColor: fill }}
            />
            <div>
              <div className="font-semibold text-slate-700 dark:text-slate-200">{name}</div>
              <div className="text-sm font-medium text-slate-500 dark:text-slate-400">${value.toFixed(2)}</div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
