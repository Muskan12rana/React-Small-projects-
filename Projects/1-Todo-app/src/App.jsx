import AppName from "./components/AppNmae.jsx";
import AddTodo from "./components/AddTodo.jsx";
import TodoItems from "./components/TodoItems";
import "./components/App.css";
function App() {
  const todoItems = [
    {
      name: "Go to Gym",
      dueDate: "4/10/2025",
    },
    {
      name: "Buy Milk",
      dueDate: "4/10/2025",
    },
  ];
  return (
    <center class="todo-container">
      <AppName />
      <AddTodo />
      <TodoItems todoItems={todoItems} />
    </center>
  );
}

export default App;
