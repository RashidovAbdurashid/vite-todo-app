import { useState, useEffect } from "react";
import TodoInput from "./components/Input";
import TodoList from "./components/Inputvalue";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos([...todos, newTodo]);
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  return (
    <div className="todo-container">
      <h1>Vazifalar</h1>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleComplete} />
    </div>
  );
}

export default App;
