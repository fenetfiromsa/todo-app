import { useState, useEffect } from "react";

function TodoForm({ addTodo, editingTodo }) {
  const [task, setTask] = useState("");

  
  useEffect(() => {
    if (editingTodo) {
      setTask(editingTodo.text);
    } else {
      setTask("");
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;
    addTodo(task);
    setTask("");
  };

  return (
    <form onSubmit={handleSubmit} className="text-center py-10">
      <input
        type="text"
        placeholder="Enter your task here"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="border-2 border-black rounded-lg w-1/2 mx-auto px-2 py-1"
      />
      <button
        type="submit"
        className={`ml-4 px-4 py-2 rounded-lg text-white ${
          editingTodo ? "bg-yellow-500 hover:bg-yellow-600" : "bg-blue-500 hover:bg-blue-600"
        }`}
      >
        {editingTodo ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}

export default TodoForm;
