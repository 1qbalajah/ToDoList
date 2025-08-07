// src/components/TodoItem.jsx
import React from 'react';

const TodoItem = ({ todo, onEdit, onDelete }) => {
  return (
    <div className="todo-item">
      <span>{todo.text}</span>
      <div className="todo-item-buttons">
        <button className="edit-btn" onClick={() => onEdit(todo)}>Edit</button>
        <button className="delete-btn" onClick={() => onDelete(todo.id)}>Hapus</button>
      </div>
    </div>
  );
};

export default TodoItem;
