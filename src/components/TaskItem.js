import React from 'react';
import { FaTrashAlt } from 'react-icons/fa';
import Button from './Button'; // Import the reusable Button

function TaskItem({ task, onDelete }) {
  return (
    <div className="task-item">
      <span>{task.text}</span>
      {/* Using the reusable Button with an icon as its child */}
      <Button onClick={() => onDelete(task.id)} className="btn-delete">
        <FaTrashAlt />
      </Button>
    </div>
  );
}

export default TaskItem;
