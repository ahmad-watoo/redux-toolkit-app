import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}
interface TodoState {
  items: Todo[];
}

const initialState: TodoState = { items: [] };
const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: (state, action: PayloadAction<string>) => {
      state.items.push({ id: Date.now(), text: action.payload, completed: false });
    },
        removeTodo: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(todo => todo.id !== action.payload);
    },
       toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    }
    }
})
export const { addTodo, removeTodo, toggleTodo} = todoSlice.actions;
export default todoSlice.reducer;