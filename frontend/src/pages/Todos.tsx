import React, { useEffect, useState } from "react";
import todoAPI from "../services/todoAPi";

interface Todo {
  _id: string;
  text: string;
  completed: boolean;
}

const Todos: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await todoAPI.get("/", { headers: { Authorization: token } });
        setTodos(res.data);
      } catch (err) {
        console.error("Failed to fetch todos:", err);
      }
    };
    fetchTodos();
  }, [token]);

  const addTodo = async () => {
    try {
      const res = await todoAPI.post("/", { text }, { headers: { Authorization: token } });
      setTodos([...todos, res.data]);
      setText("");
    } catch (err) {
      console.error("Failed to add todo:", err);
    }
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    try {
      const res = await todoAPI.put(`/${id}`, { completed: !completed }, { headers: { Authorization: token } });
      setTodos(todos.map(t => (t._id === id ? res.data : t)));
    } catch (err) {
      console.error("Failed to toggle todo:", err);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      await todoAPI.delete(`/${id}`, { headers: { Authorization: token } });
      setTodos(todos.filter(t => t._id !== id));
    } catch (err) {
      console.error("Failed to delete todo:", err);
    }
  };

  return (
    <div>
      <h2>My Todos</h2>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Add todo" />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo._id}>
            <span
              style={{ textDecoration: todo.completed ? "line-through" : "none", cursor: "pointer" }}
              onClick={() => toggleTodo(todo._id, todo.completed)}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todos;
