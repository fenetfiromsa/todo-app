import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import TodoForm from "./components/Todoform";
import Todolist from "./components/Todolist";

function App() {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);


  useEffect(() => {
    axios
      .get("http://localhost:5003/todos")
      .then((res) => setTodos(res.data))
      .catch((err) => console.error("Error fetching todos:", err));
  }, []);

  
  const addOrUpdateTodo = async (text) => {
    try {
      if (editingTodo) {
        
        const res = await axios.put(`http://localhost:5003/todos/${editingTodo._id}`, {
          text,
        });
        setTodos(todos.map((todo) => (todo._id === editingTodo._id ? res.data : todo)));
        setEditingTodo(null);
      } else {
        
        const res = await axios.post("http://localhost:5003/todos", { text });
        setTodos([...todos, res.data]);
      }
    } catch (err) {
      console.error("Error saving todo:", err);
    }
  };

  return (
    <div className="bg-black h-screen pt-10">
      <div className="bg-white w-1/2 mx-auto rounded-lg">
        <h1 className="text-center text-black pt-10 font-extrabold text-2xl">
          To-Do App
        </h1>
        <TodoForm addTodo={addOrUpdateTodo} editingTodo={editingTodo} />

      <Todolist
        todos={todos}
        setTodos={setTodos}
        setEditingTodo={setEditingTodo}
      />
      </div>

      
    </div>
  );
}

export default App;
