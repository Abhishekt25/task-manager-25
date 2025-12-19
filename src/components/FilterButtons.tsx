import React, { memo, useMemo } from 'react';
import type{ FilterType } from '../types';
import { useTasks } from '../context/TaskContext';

const FilterButtons: React.FC = memo(() => {
  const { filter, setFilter, tasks, clearCompleted } = useTasks();

  const filters: { key: FilterType; label: string }[] = useMemo(() => [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'completed', label: 'Completed' },
  ], []);

  const pendingCount = useMemo(() => 
    tasks.filter(task => !task.completed).length, 
    [tasks]
  );

  const completedCount = useMemo(() => 
    tasks.filter(task => task.completed).length, 
    [tasks]
  );

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full">
            {pendingCount} pending
          </span>
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300 rounded-full">
            {completedCount} completed
          </span>
          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-full">
            {tasks.length} total
          </span>
        </div>
        
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-4 py-2 rounded-md transition-all duration-300 ${
                filter === key
                  ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-300'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        
        {completedCount > 0 && (
          <button
            onClick={clearCompleted}
            className="px-4 py-2 text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-300 text-sm font-medium"
          >
            Clear Completed
          </button>
        )}
      </div>
    </div>
  );
});

FilterButtons.displayName = 'FilterButtons';
export default FilterButtons;