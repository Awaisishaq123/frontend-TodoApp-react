import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return (
      <div className="text-center text-gray-400 mt-10 text-lg">
        No tasks yet 🤔 — Add your first todo!
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full max-w-lg mx-auto mt-4 space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default TodoList;
