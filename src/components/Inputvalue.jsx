function TodoList({ todos, onToggle }) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={todo.completed}
          onClick={() => onToggle(todo.id)}
        >
          <span>{todo.text}</span>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
