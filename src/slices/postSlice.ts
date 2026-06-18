import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
export interface Post {
  id: number;
  title: string;
  body: string;
}

interface PostState {
  data: Post[];
  loading: boolean;
  error: string | null;
}
export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );
  return res.json() as Promise<Post[]>;
});
const initialState: PostState = { data: [], loading: false, error: null };
const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Something went wrong";
      });
  }
});

export default postSlice.reducer;
