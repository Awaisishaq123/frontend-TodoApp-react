import React, { useState } from "react";
import { Check, Trash2, Edit2 } from "lucide-react"; // icons (from lucide-react library)

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    if (newText.trim()) {
      onEdit(todo.id, newText);
      setIsEditing(false);
    }
  };

  return (
    <div className="flex items-center justify-between bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 mb-3 transition-all hover:shadow-lg hover:scale-[1.01]">
      {/* Left Side: Checkbox + Text */}
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 accent-blue-500 cursor-pointer"
        />

        {isEditing ? (
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            className="bg-transparent border-b border-gray-400 text-white outline-none px-1"
            autoFocus
          />
        ) : (
          <p
            className={`text-lg ${
              todo.completed ? "line-through text-gray-400" : "text-white"
            }`}
          >
            {todo.text}
          </p>
        )}
      </div>

      {/* Right Side: Action Buttons */}
      <div className="flex items-center gap-3">
        {isEditing ? (
          <button
            onClick={handleSave}
            className="text-green-400 hover:text-green-500 transition"
          >
            <Check size={20} />
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-400 hover:text-blue-500 transition"
          >
            <Edit2 size={20} />
          </button>
        )}

        <button
          onClick={() => onDelete(todo.id)}
          className="text-red-400 hover:text-red-500 transition"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
