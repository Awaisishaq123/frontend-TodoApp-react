import React, { useEffect, useState } from "react";

function Home() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const API_URL = "https://backend-todo-app-react-o8kk.vercel.app/api/todos"; // Make sure your backend is running!

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTodos(data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const newTodo = await res.json();
      setTodos([newTodo, ...todos]);
      setText("");
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  const handleToggleTodo = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}/toggle`, { method: "PATCH" });
      const updated = await res.json();
      setTodos(todos.map((t) => (t._id === id ? updated : t)));
    } catch (error) {
      console.error("Error toggling todo:", error);
    }
  };

  const handleEditStart = (todo) => {
    setEditId(todo._id);
    setEditText(todo.text);
  };

  const handleEditSave = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: editText }),
      });
      const updated = await res.json();
      setTodos(todos.map((t) => (t._id === id ? updated : t)));
      setEditId(null);
      setEditText("");
    } catch (error) {
      console.error("Error editing todo:", error);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setTodos(todos.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950 to-black flex justify-center items-center p-4 sm:p-6">
      <div className="relative w-full max-w-2xl bg-gradient-to-br from-gray-900/40 to-black/40 border border-purple-500/30 backdrop-blur-3xl shadow-[0_0_100px_rgba(168,85,247,0.5)] rounded-[2.5rem] p-6 sm:p-10 overflow-hidden transform transition-all duration-500">

        {/* Dynamic Background Glow - More vibrant and contained */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-fuchsia-900/20 via-blue-900/20 to-purple-900/20 blur-[90px] opacity-80 animate-slow-pulse"></div>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-12 bg-gradient-to-r from-fuchsia-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent tracking-tight drop-shadow-[0_0_30px_rgba(168,85,247,0.7)] animate-fade-in">
          ✨ Radiant Todo Realm ✨
        </h1>

        {/* Add Todo Form */}
        <form
          onSubmit={handleAddTodo}
          className="flex flex-col sm:flex-row items-center gap-4 mb-10 bg-gradient-to-r from-purple-900/30 to-indigo-900/30 rounded-3xl p-4 border border-purple-500/40 shadow-xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="✍️ Enter a new cosmic task..."
            className="flex-1 w-full bg-white/10 text-white placeholder-purple-200 px-5 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-fuchsia-400 border border-transparent focus:border-fuchsia-400 transition-all duration-200"
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-3 font-bold rounded-2xl bg-gradient-to-r from-green-500 to-teal-500 hover:from-teal-500 hover:to-green-500 text-white shadow-[0_0_25px_rgba(52,211,153,0.7)] transition-all duration-400 ease-in-out transform hover:-translate-y-1 hover:scale-105 active:scale-95"
          >
            Add Task
          </button>
        </form>

        {/* Todo List */}
        <ul className="space-y-5 max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-fuchsia-600/70 scrollbar-track-transparent">
          {todos.length === 0 && (
            <p className="text-center text-purple-300 text-lg py-10 animate-fade-in-slow">
              No tasks to conquer the galaxy yet! 🚀
            </p>
          )}

          {todos.map((todo) => (
            <li
              key={todo._id}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gradient-to-r from-gray-800/80 to-gray-900/80 border border-purple-500/20 rounded-2xl p-5 hover:shadow-[0_0_45px_rgba(168,85,247,0.5)] transition-all duration-400 transform hover:scale-[1.02]"
            >
              <div
                className={`flex-1 text-xl cursor-pointer py-1 ${
                  todo.completed
                    ? "line-through text-gray-500 italic"
                    : "text-purple-100 font-medium"
                } transition-all duration-300`}
                onClick={() => handleToggleTodo(todo._id)}
              >
                {editId === todo._id ? (
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    // Removed line-through for edit input specifically
                    className="bg-white/15 text-white px-4 py-2 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-amber-300 border border-transparent focus:border-amber-300"
                  />
                ) : (
                  todo.text
                )}
              </div>

              <div className="flex gap-3 mt-4 sm:mt-0 ml-0 sm:ml-4 flex-wrap justify-end">
                {editId === todo._id ? (
                  <button
                    onClick={() => handleEditSave(todo._id)}
                    className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-green-600 hover:to-emerald-500 text-white px-4 py-2 rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.8)] font-semibold transform hover:-translate-y-0.5 active:scale-95"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => handleEditStart(todo)}
                    className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-orange-500 hover:to-amber-400 text-gray-900 px-4 py-2 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(251,191,36,0.8)] transform hover:-translate-y-0.5 active:scale-95"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => handleDeleteTodo(todo._id)}
                  className="bg-gradient-to-r from-rose-500 to-red-600 hover:from-red-600 hover:to-rose-500 text-white px-4 py-2 rounded-xl transition-all shadow-[0_0_20px_rgba(244,63,94,0.8)] font-semibold transform hover:-translate-y-0.5 active:scale-95"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <p className="text-center text-gray-500 mt-12 text-sm md:text-base tracking-wide text-purple-300/70">
          🌌 Crafted with <span className="text-pink-400 font-semibold">React</span>,{" "}
          <span className="text-indigo-400 font-semibold">TailwindCSS</span> &{" "}
          <span className="text-fuchsia-400 font-semibold">MongoDB</span>
        </p>
      </div>
    </div>
  );
}

export default Home;