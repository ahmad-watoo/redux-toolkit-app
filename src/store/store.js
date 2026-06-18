import { configureStore} from '@reduxjs/toolkit'
import counterReducer from '../slices/counterSlice'
import cartReducer from '../slices/cartSlice'
import todoReducer from '../slices/todoSlice'
import authReducer from '../slices/authSlice'
import postsReducer from '../slices/postSlice'
export const store = configureStore({
    reducer: {
        counter: counterReducer,
         todos: todoReducer,
         cart: cartReducer,
         auth: authReducer,
         posts: postsReducer
    }
})