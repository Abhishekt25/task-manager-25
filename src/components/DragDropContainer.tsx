import React from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';

import type { Task } from '../types';
import TaskItem from './TaskItem';

interface DragDropContainerProps {
  tasks: Task[];
  onDragEnd: (result: DropResult) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const DragDropContainer: React.FC<DragDropContainerProps> = ({
  tasks,
  onDragEnd,
  onToggle,
  onDelete,
}) => {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="tasks">
        {(provided) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="space-y-3"
          >
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    className="transition-transform duration-300 hover:scale-[1.005]"
                  >
                    <TaskItem
                      task={task}
                      onToggle={onToggle}
                      onDelete={onDelete}
                      dragHandleProps={provided.dragHandleProps}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default React.memo(DragDropContainer);