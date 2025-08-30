import React, { useState } from 'react';
import Button from './Button'; 

function AddTaskForm({ onAddTask }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      alert('Please enter a task!');
      return;
    }
    onAddTask(text);
    setText('');
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      
      <Button type="submit" className="btn-submit">
        Add Task
      </Button>
    </form>
  );
}

export default AddTaskForm;
