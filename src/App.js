import { useEffect, useState } from "react";
import { getTodos, addTodo, deleteTodo } from "./api";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // fetch todos on page load
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    const res = await getTodos();
    setTodos(res.data);
  };

  const handleAdd = async () => {
    if (!text.trim()) return;
    await addTodo(text);
    setText("");
    loadTodos();
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    loadTodos();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Todo App (MongoDB + Express + React)</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />

      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map((t) => (
          <li key={t._id}>
            {t.text}{" "}
            <button onClick={() => handleDelete(t._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
