import { configureStore} from '@reduxjs/toolkit'
import counterReducer from '../slices/counterSlice'
import cartReducer from '../slices/cartSlice'
import todoReducer from '../slices/todoSlice'
export const store = configureStore({
    reducer: {
        counter: counterReducer,
         todos: todoReducer,
         cart: cartReducer,
    }
})