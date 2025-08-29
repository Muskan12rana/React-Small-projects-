import TodoItem from "./TodoItem";

const TodoItems = ({ todoItems }) => {
  return (
    <div className="items-container">
      {todoItems.map((item) => (
        <TodoItem todoDate={item.dueDate} todoItem={item.name}></TodoItem>
      ))}
    </div>
  );
};

export default TodoItems;
