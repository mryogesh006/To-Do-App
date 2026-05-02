import React, { useState } from "react";
import { produce } from "immer";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);

  const addTask = () => {
    if (!input.trim()) return;

    if (editingId) {
      updateTask(editingId, input);
      setEditingId(null);
      setInput("");
      return;
    }

    setTodos(
      produce((draft) => {
        draft.push({
          id: Date.now(),
          text: input,
          completed: false
        });
      })
    );

    setInput("");
  };

  const deleteTask = (id) => {
    setTodos(
      produce((draft) => {
        return draft.filter((todo) => todo.id !== id);
      })
    );
  };

  const toggleTask = (id) => {
    setTodos(
      produce((draft) => {
        const todo = draft.find((t) => t.id === id);
        if (todo) {
          todo.completed = !todo.completed;
        }
      })
    );
  };

  const updateTask = (id, newText) => {
    setTodos(
      produce((draft) => {
        const todo = draft.find((t) => t.id === id);
        if (todo) {
          todo.text = newText;
        }
      })
    );
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Todo Application</h1>

 
      <input
        type="text"
        placeholder="Enter a task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>

      <h2>Task List</h2>
      <ul style={{ listStyle: "none" }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ margin: "10px" }}>
       
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTask(todo.id)}
              style={{ marginRight: 8 }}
            />

            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                margin: "0 10px",
                color: "black"
              }}
            >
              {todo.text}
            </span>

            <button onClick={() => deleteTask(todo.id)}>
              Delete
            </button>
            {' '}
            <button onClick={() => { setInput(todo.text); setEditingId(todo.id); }}>
              Update
            </button>

          </li>
        ))}
      </ul>
    </div>
  );
}