import React, { useState } from "react";
function TodoInput({ onAdd }) {
  const [text, setText] = useState("");
  return (
    <input
      value={text}
      onChange={(e) => setText(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && text) {
          onAdd(text);
          setText("");
        }
      }}
      placeholder="Add todo"
    />
  );
}
export default TodoInput;
