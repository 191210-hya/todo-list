function App() {
  const [todoitem, setTodoitem] = React.useState("");
  const [todolist, setTodolist] = React.useState([]);

  const sortTodo = (o1, o2) => {
    if (o1.isCompleted !== o2.isCompleted) {
      return o1.isCompleted ? 1 : -1;
    }
    return o1.id - o2.id;
  };

  function AddTodo() {
    if (!todoitem.length) {
      alert("不可为空");
      return;
    }
    const addedList = [
      ...todolist,
      { id: Math.random() + Date.now(), item: todoitem, isCompleted: false },
    ];
    addedList.sort(sortTodo);
    setTodolist(addedList);
    setTodoitem("");
  }

  function DeletedTodo(id) {
    const DeletedTodolist = todolist.filter((todo) => todo.id !== id);
    setTodolist(DeletedTodolist);
  }

  function ToggleTodo(id) {
    const ToggledTodolist = todolist.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          isCompleted: !todo.isCompleted,
        };
      }
      return todo;
    });
    ToggledTodolist.sort(sortTodo);
    setTodolist(ToggledTodolist);
  }

  return (
    <main>
      <h1>Todo List</h1>
      <input
        type="text"
        placeholder="请输入待办事项"
        value={todoitem}
        onChange={(event) => setTodoitem(event.target.value)}
      />
      <button onClick={AddTodo}>添加</button>
      <ul>
        {todolist.map((todo) => (
          <li
            className={todo.isCompleted ? "deleted" : ""}
            key={todo.id}
          >
            <input
              type="checkbox"
              checked={todo.isCompleted}
              onChange={() => ToggleTodo(todo.id)}
            />
            {todo.item}
            <button onClick={() => DeletedTodo(todo.id)}>删除</button>
          </li>
        ))}
      </ul>
    </main>
  );
}

const appEl = document.querySelector("#app");
const root = ReactDOM.createRoot(appEl);

root.render(<App />);
