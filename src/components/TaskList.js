import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onDelete }) {
  return (
    <div className="task-list-container">
      {tasks.length > 0 ? (
        tasks.map((task) => (
          <TaskItem key={task.id} task={task} onDelete={onDelete} />
        ))
      ) : (
        <p className="no-tasks">No tasks to show. Add one above!</p>
      )}
    </div>
  );
}

export default TaskList;