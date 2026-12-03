import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "./postsSlice";

const STORAGE_KEY = "lab9-posts-router";

// Начальное состояние стора — посты, сохранённые в прошлый раз
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? { posts: { items: saved } } : undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: {
    posts: postsReducer,
  },
  preloadedState: loadState(),
});

// Сохраняем посты в localStorage при каждом их изменении
let lastItems = store.getState().posts.items;
store.subscribe(() => {
  const { items } = store.getState().posts;
  if (items !== lastItems) {
    lastItems = items;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
});
