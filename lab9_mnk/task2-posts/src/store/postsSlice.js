import { createSlice } from "@reduxjs/toolkit";

// Слайс постов: список постов, редьюсеры и action creators
const postsSlice = createSlice({
  name: "posts",
  initialState: { items: [] },
  reducers: {
    postAdded: {
      reducer(state, action) {
        state.items.unshift(action.payload); // новые посты сверху
      },
      // prepare формирует пост: id и дата создаются здесь, редьюсер остаётся чистым
      prepare({ title, body }) {
        return {
          payload: {
            id: crypto.randomUUID(),
            title,
            body,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    postDeleted(state, action) {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
  },
});

export const { postAdded, postDeleted } = postsSlice.actions;
export default postsSlice.reducer;

// Селекторы
export const selectPosts = (state) => state.posts.items;
export const selectPostsCount = (state) => state.posts.items.length;
export const selectPostById = (state, id) => state.posts.items.find((p) => p.id === id);
