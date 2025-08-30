import React, { useState } from 'react';
import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Create an attractive UI' },
    { id: 2, text: 'Learn React state management' },
  ]);

  const addTask = (text) => {
    const id = Math.floor(Math.random() * 10000) + 1;
    const newTask = { id, text };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Task Tracker</h1>
        <p>Stay organized and productive</p>
      </header>
      <main>
        <AddTaskForm onAddTask={addTask} />
        <TaskList tasks={tasks} onDelete={deleteTask} />
      </main>
    </div>
  );
}

export default App;