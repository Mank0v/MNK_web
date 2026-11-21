/* eslint-disable react/only-export-components */
import { createContext, useContext, useEffect, useReducer } from "react";

const STORAGE_KEY = "lab8-posts-router";
const PostsContext = createContext(null);

function postsReducer(state, action) {
  switch (action.type) {
    case "add":
      return [action.post, ...state];
    case "delete":
      return state.filter((p) => p.id !== action.id);
    default:
      throw new Error(`Неизвестное действие: ${action.type}`);
  }
}

function loadPosts() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// Общее хранилище постов, доступное всем страницам
export function PostsProvider({ children }) {
  const [posts, dispatch] = useReducer(postsReducer, undefined, loadPosts);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  const value = {
    posts,
    addPost({ title, body }) {
      const post = { id: crypto.randomUUID(), title, body, createdAt: new Date().toISOString() };
      dispatch({ type: "add", post });
      return post;
    },
    deletePost(id) {
      dispatch({ type: "delete", id });
    },
    getPost(id) {
      return posts.find((p) => p.id === id);
    },
  };

  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error("usePosts должен использоваться внутри PostsProvider");
  return ctx;
}
