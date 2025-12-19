import React, { memo } from 'react';
import { Trash2, Check, GripVertical } from 'lucide-react';
import type { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  dragHandleProps?: any;
}

const TaskItem: React.FC<TaskItemProps> = memo(({ task, onToggle, onDelete, dragHandleProps }) => {
  return (
    <div className="group flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 animate-fadeIn">
      <div
        {...dragHandleProps}
        className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
      >
        <GripVertical className="w-5 h-5" />
      </div>
      
      <button
        onClick={() => onToggle(task.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all duration-300 ${
          task.completed
            ? 'bg-green-500 border-green-500'
            : 'border-gray-300 dark:border-gray-600 hover:border-green-500'
        }`}
        aria-label={task.completed ? 'Mark as pending' : 'Mark as completed'}
      >
        {task.completed && <Check className="w-4 h-4 text-white" />}
      </button>
      
      <div className="flex-grow">
        <p
          className={`transition-all duration-300 ${
            task.completed
              ? 'line-through text-gray-500 dark:text-gray-400'
              : 'text-gray-800 dark:text-gray-200'
          }`}
        >
          {task.title}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </p>
      </div>
      
      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400 transition-all duration-300"
        aria-label="Delete task"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
});

TaskItem.displayName = 'TaskItem';
export default TaskItem;