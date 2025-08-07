// src/components/TodoForm.js
import React, { useState, useEffect } from 'react';

const TodoForm = ({ addTodo, editTodo, todoToEdit }) => {
  const [text, setText] = useState('');

  useEffect(() => {
    if (todoToEdit) {
      setText(todoToEdit.text);
    }
  }, [todoToEdit]);

  const handleSubmit = e => {
    e.preventDefault();
    if (!text.trim()) return;
    if (todoToEdit) {
      editTodo({ ...todoToEdit, text });
    } else {
      addTodo({ id: Date.now(), text });
    }
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={text}
        placeholder="Tambah Jadwal..."
        onChange={e => setText(e.target.value)}
      />
      <button type="submit">{todoToEdit ? 'Edit' : 'Tambah'}</button>
    </form>
  );
};

export default TodoForm;
