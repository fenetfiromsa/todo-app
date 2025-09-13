import axios from "axios";

function Todolist({ todos, setTodos, setEditingTodo }) {

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5003/todos/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  
  const handleEdit = (todo) => {
    setEditingTodo(todo);
  };

  return (
    <ul className="max-w-md mx-auto mt-6 space-y-2 pb-5">
      {todos.map((todo) => (
        <li
          key={todo._id}
          className="p-3 bg-black rounded-md border flex justify-between items-center"
        >
          <span className="text-white">{todo.text}</span>
          <div className="space-x-2">
            <button
              className="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
              onClick={() => handleEdit(todo)}
            >
              Edit
            </button>
            <button
              className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              onClick={() => handleDelete(todo._id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default Todolist;
