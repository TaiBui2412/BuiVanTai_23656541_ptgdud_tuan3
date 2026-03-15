import React from "react";
const TodoItem = React.memo(({ todo, onDelete, onToggle }) => {
  console.log("render item", todo.id);
  return (
    <li>
      <span
        style={{
          textDecoration: todo.done ? "line-through" : "none",
          cursor: "pointer",
        }}
        onClick={() => onToggle(todo.id)}
      >
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
});
export default TodoItem;
