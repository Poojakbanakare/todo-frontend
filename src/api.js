import axios from "axios";

const API = axios.create({
  baseURL: "https://todo-backend-jk96.onrender.com"
});

// Get all todos
export const getTodos = () => API.get("/todos");

// Add a new todo
export const addTodo = (text) => API.post("/todos", { text });

// Delete a todo
export const deleteTodo = (id) => API.delete(`/todos/${id}`);

export default API;
