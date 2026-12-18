import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  // 1. STATE MANAGEMENT & DATA PERSISTENCE (Lazy initialization)
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('todoTasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('All'); // 'All', 'Completed', 'Incomplete'
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // 2. PERFORMANCE OPTIMIZATION & REFS
  const inputRef = useRef(null);
  const editInputRef = useRef(null);

  // Sync tasks to localStorage whenever the tasks array changes
  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Focus the main input when the component mounts
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Focus the edit input when a user starts editing a task
  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [editingId]);

  // 3. TASK MANAGEMENT LOGIC
  const addTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    const newTask = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      completed: false,
    };
    
    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditingText(task.text);
  };

  const saveEdit = (id) => {
    if (!editingText.trim()) return;
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editingText.trim() } : task
      )
    );
    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  // 4. FILTERING TASKS
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Completed') return task.completed;
    if (filter === 'Incomplete') return !task.completed;
    return true; // 'All'
  });

  return (
    <div className="app-container">
      <header className="header">
        <h1>Task Manager</h1>
      </header>

      {/* Task Input Form */}
      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          ref={inputRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          className="task-input"
        />
        <button type="submit" className="btn btn-add">Add Task</button>
      </form>

      {/* Filter Controls */}
      <div className="filters">
        {['All', 'Incomplete', 'Completed'].map((f) => (
          <button
            key={f}
            className={`btn-filter ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task List */}
      <ul className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-message">No tasks found.</p>
        ) : (
          filteredTasks.map((task) => (
            <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              {editingId === task.id ? (
                <div className="edit-mode">
                  <input
                    type="text"
                    ref={editInputRef}
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="edit-input"
                  />
                  <div className="edit-actions">
                    <button onClick={() => saveEdit(task.id)} className="btn btn-save">Save</button>
                    <button onClick={cancelEdit} className="btn btn-cancel">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="view-mode">
                  <div className="task-content" onClick={() => toggleComplete(task.id)}>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleComplete(task.id)}
                      className="task-checkbox"
                    />
                    <span className="task-text">{task.text}</span>
                  </div>
                  <div className="task-actions">
                    <button onClick={() => startEditing(task)} className="btn btn-edit">Edit</button>
                    <button onClick={() => deleteTask(task.id)} className="btn btn-delete">Delete</button>
                  </div>
                </div>
              )}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;