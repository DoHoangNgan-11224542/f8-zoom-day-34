let uniqId = 0;

function TodoApp() {
  const [inputValue, setInputValue] = React.useState("");
  const [todos, setTodos] = React.useState([]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      const newTodo = {
        id: ++uniqId,
        text: inputValue.trim(),
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setInputValue("");
    }
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const totalTask = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const remainingCount = totalTask - completedCount;

  React.useEffect(() => {
    console.log(todos);
  }, [todos]);

  return (
    <div className="todo-container">
      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Nhập task mới..."
        />
        <button type="submit" className="btn-add">Thêm</button>
      </form>
      <div className="todo-stats">
        <p>
          Tổng: {totalTask} tasks, Hoàn thành: {completedCount} tasks, Còn lại:{" "}
          {remainingCount} tasks.
        </p>
      </div>
      {todos.length === 0 ? (
        <p>Chưa có task nào. Hãy thêm task đầu tiên!</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item ${todo.completed ? "completed" : ""}`}
            >
              <label className="todo-label">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id)}
                />

                <span>{todo.text}</span>
              </label>

              <button
                type="button"
                className="btn-delete"
                onClick={() => handleDelete(todo.id)}
              >
                Xóa
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const app = (
  <>
    <h1>Todo List App</h1>
    <TodoApp />
  </>
);

const root = ReactDOM.createRoot(document.querySelector("#root"));

root.render(app);
