import React, { useState } from "react";

function AddTodoForm({ onAdd }) {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    onAdd(task);
    setTask("");
  };

  return (
    <div className="w-full flex justify-center mt-8">
      <form
        onSubmit={handleSubmit}
        className="flex items-center w-full max-w-lg bg-white/10 backdrop-blur-md rounded-2xl shadow-lg p-3 border border-white/20 transition-all duration-300 hover:shadow-xl"
      >
        {/* Input Field */}
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="✍️ Write your next task..."
          className="flex-grow bg-transparent text-white placeholder-gray-300 px-4 py-2 text-lg focus:outline-none"
        />

        {/* Add Button */}
        <button
          type="submit"
          className="ml-2 px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl text-sm font-semibold hover:opacity-90 active:scale-95 transition-all duration-200"
        >
          Add Task
        </button>
      </form>
    </div>
  );
}

export default AddTodoForm;
