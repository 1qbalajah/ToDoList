// src/App.jsx
import React, { useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoItem from './components/TodoItem.jsx';
import { ThemeProvider, useTheme } from './themeContext.jsx';
import './styles/App.css';

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [todoToEdit, setTodoToEdit] = useState(null);
  const { darkMode, toggleTheme } = useTheme();

  const addTodo = todo => setTodos([...todos, todo]);

  const editTodo = updatedTodo => {
    setTodos(todos.map(t => (t.id === updatedTodo.id ? updatedTodo : t)));
    setTodoToEdit(null);
  };

  const deleteTodo = id => setTodos(todos.filter(t => t.id !== id));

  return (
    <div className={`app-container ${darkMode ? 'dark' : 'light'}`}>
      <h1>ToDo List</h1>
      <button onClick={toggleTheme} className="toggle-theme-btn">
      {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
      </button>


      <TodoForm addTodo={addTodo} editTodo={editTodo} todoToEdit={todoToEdit} />
      <div className="todo-list">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onEdit={setTodoToEdit}
            onDelete={deleteTodo}
          />
        ))}
      </div>
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <TodoApp />
  </ThemeProvider>
);

export default App;
