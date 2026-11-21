import { useEffect, useState } from "react";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

const STORAGE_KEY = "lab8-posts";

function loadPosts() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// Главный компонент: хранит состояние и объединяет форму и список
function App() {
  const [posts, setPosts] = useState(loadPosts);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  function addPost({ title, body }) {
    const post = {
      id: crypto.randomUUID(),
      title,
      body,
      createdAt: new Date().toISOString(),
    };
    setPosts((prev) => [post, ...prev]); // новые посты сверху
  }

  function deletePost(id) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <main className="container">
      <h1>Посты</h1>
      <PostForm onCreate={addPost} />
      <PostList posts={posts} onDelete={deletePost} />
    </main>
  );
}

export default App;
