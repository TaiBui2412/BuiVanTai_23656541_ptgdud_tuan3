import React, { useState, useCallback } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", done: false },
    // ...add more for testing performance
  ]);

  const onDelete = useCallback((id) => {
    setTodos((todos) => todos.filter((t) => t.id !== id));
  }, []);

  const onToggle = useCallback((id) => {
    setTodos((todos) =>
      todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }, []);

  const onAdd = (text) => {
    setTodos((todos) => [...todos, { id: Date.now(), text, done: false }]);
  };

  return (
    <div>
      <TodoInput onAdd={onAdd} />
      <TodoList todos={todos} onDelete={onDelete} onToggle={onToggle} />
    </div>
  );
}

export default TodoApp;
