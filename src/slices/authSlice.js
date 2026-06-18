import { createSlice} from '@reduxjs/toolkit'
const authSlice = createSlice({
    name : "auth",
    initialState: { user: null, isLoggedIn: false},
    reducers:{
        Login: (state, action) => {
            state.user = action.payload,
            state.isLoggedIn  = true;
        },
        Logout: (state) => {
            state.user = null,
            state.isLoggedIn = false;
        }
    }
});

export const {Login, Logout} = authSlice.actions;
export default authSlice.reducer;