import { useState } from "react";
import { addTodo, removeTodo, toggleTodo } from "../slices/todoSlice";
import { useAppSelector, useAppDispatch } from "../hooks";

import toast from "react-hot-toast";
function TodoApp() {
  const [text, setText] = useState("");
  const dispatch = useAppDispatch();
  const todos = useAppSelector((state) => state.todos.items);

  const handleAddTodo = () => {
    if (!text.trim()) {
      toast.error("Todo cannot be empty");
      return;
    }
    dispatch(addTodo(text));
    toast.success("Todo Added");
    setText("");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-3 sm:p-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-4 sm:p-6 md:p-8 shadow-xl">
        <h1 className="mb-4 sm:mb-6 text-center text-2xl sm:text-3xl font-bold text-slate-800">
          Todo App
        </h1>

        {/* Input Section */}
        <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row gap-2 sm:gap-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a todo..."
            className="w-full flex-1 rounded-lg border border-slate-300 px-3 sm:px-4 py-2.5 sm:py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-sm sm:text-base"
          />

          <button
            onClick={handleAddTodo}
            className="w-full sm:w-auto rounded-lg bg-indigo-600 px-4 sm:px-6 py-2.5 sm:py-3 font-medium text-white transition hover:bg-indigo-700 text-sm sm:text-base"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-2 sm:space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4"
            >
              <span
                className={`w-full sm:flex-1 text-sm sm:text-lg ${
                  todo.completed
                    ? "text-slate-400 line-through"
                    : "text-slate-700"
                }`}
              >
                {todo.text}
              </span>

              <div className="flex w-full sm:w-auto gap-2">
                <button
                  onClick={() => dispatch(toggleTodo(todo.id))}
                  className={`flex-1 sm:flex-none rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white transition ${
                    todo.completed
                      ? "bg-yellow-500 hover:bg-yellow-600"
                      : "bg-green-500 hover:bg-green-600"
                  }`}
                >
                  {todo.completed ? "Undo" : "Done"}
                </button>

                <button
                  onClick={() => dispatch(removeTodo(todo.id))}
                  className="flex-1 sm:flex-none rounded-lg bg-red-500 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white transition hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <div className="py-6 sm:py-8 text-center text-slate-400 text-sm sm:text-base">
            No todos yet. Add one above ✨
          </div>
        )}
      </div>
    </div>
  );
}
export default TodoApp;
