import React, { useMemo } from 'react';
import type { DropResult } from '@hello-pangea/dnd';
import { useTasks } from '../context/TaskContext';
import DragDropContainer from './DragDropContainer';
import { ClipboardCheck } from 'lucide-react';


const TaskList: React.FC = () => {
  const { tasks, filter, toggleTask, deleteTask, reorderTasks } = useTasks();

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'completed':
        return tasks.filter(task => task.completed);
      case 'pending':
        return tasks.filter(task => !task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    if (result.destination.index === result.source.index) return;
    
    reorderTasks(result.source.index, result.destination.index);
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <ClipboardCheck className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
        <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">
          No tasks yet
        </h3>
        <p className="text-gray-500 dark:text-gray-500">
          Add your first task using the form above!
        </p>
      </div>
    );
  }

  if (filteredTasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
          <ClipboardCheck className="w-8 h-8 text-gray-400 dark:text-gray-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">
          No {filter} tasks
        </h3>
        <p className="text-gray-500 dark:text-gray-500">
          {filter === 'completed' ? 'Complete some tasks to see them here!' : 'All tasks are completed!'}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <DragDropContainer
        tasks={filteredTasks}
        onDragEnd={handleDragEnd}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  );
};

export default TaskList;