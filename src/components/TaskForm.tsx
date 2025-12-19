import React, { useState, useCallback, memo } from 'react';
import { Plus } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

const TaskForm: React.FC = memo(() => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    
    if (!trimmedTitle) {
      setError('Task title cannot be empty');
      return;
    }
    
    if (trimmedTitle.length > 100) {
      setError('Task title must be less than 100 characters');
      return;
    }
    
    addTask(trimmedTitle);
    setTitle('');
    setError('');
  }, [title, addTask]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (error) setError('');
  }, [error]);

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-grow">
          <input
            type="text"
            value={title}
            onChange={handleChange}
            placeholder="Enter a new task..."
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-300"
            maxLength={100}
          />
          {error && (
            <p className="mt-1 text-red-500 text-sm transition-all duration-300">{error}</p>
          )}
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <Plus className="w-5 h-5" />
          Add Task
        </button>
      </div>
      <div className="mt-2 text-sm text-gray-500 dark:text-gray-400 text-right">
        {title.length}/100 characters
      </div>
    </form>
  );
});

TaskForm.displayName = 'TaskForm';
export default TaskForm;