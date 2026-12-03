import { Link, NavLink, Route, Routes } from "react-router-dom";
import PostsPage from "./pages/PostsPage";
import NewPostPage from "./pages/NewPostPage";
import PostPage from "./pages/PostPage";
import NotFoundPage from "./pages/NotFoundPage";

const navClass = ({ isActive }) => "link" + (isActive ? " active" : "");

function App() {
  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <Link to="/" className="logo">📝 Посты</Link>
          <NavLink to="/" end className={navClass}>Все посты</NavLink>
          <NavLink to="/new" className={navClass}>Добавить пост</NavLink>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<PostsPage />} />
          <Route path="/new" element={<NewPostPage />} />
          <Route path="/posts/:id" element={<PostPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
