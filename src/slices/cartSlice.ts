import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
export interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

interface CartState {
  items: CartItem[];
}
const initialState: CartState = { items: [] };
const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers:{
         addToCart: (state, action: PayloadAction<Omit<CartItem, "qty">>) => {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
    },
        removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },

        ClearCart: (state) => {
            state.items = [];
        }
    }
})
export const {addToCart, removeFromCart, ClearCart} = cartSlice.actions;
export default cartSlice.reducer;