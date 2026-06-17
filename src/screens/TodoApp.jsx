import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, removeTodo, toggleTodo } from "../slices/todoSlice.js";

function TodoApp() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.items);

  return (
  <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
    <div className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-xl">
      <h1 className="mb-6 text-center text-3xl font-bold text-slate-800">
        Todo App
      </h1>

      {/* Input Section */}
      <div className="mb-6 flex gap-3">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a todo..."
          className="flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />

        <button
          onClick={() => {
            if (!text.trim()) return;
            dispatch(addTodo(text));
            setText("");
          }}
          className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <ul className="space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            <span
              className={`flex-1 text-lg ${
                todo.completed
                  ? "text-slate-400 line-through"
                  : "text-slate-700"
              }`}
            >
              {todo.text}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => dispatch(toggleTodo(todo.id))}
                className={`rounded-lg px-4 py-2 text-sm font-medium text-white transition ${
                  todo.completed
                    ? "bg-yellow-500 hover:bg-yellow-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                {todo.completed ? "Undo" : "Done"}
              </button>

              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <div className="py-8 text-center text-slate-400">
          No todos yet. Add one above ✨
        </div>
      )}
    </div>
  </div>
);
}
export default TodoApp;
