import { Link, useNavigate, useParams } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import { formatDate } from "../utils";

function PostPage() {
  const { id } = useParams();
  const { getPost, deletePost } = usePosts();
  const navigate = useNavigate();
  const post = getPost(id);

  if (!post) {
    return (
      <div className="card">
        <h2>Пост не найден</h2>
        <Link to="/">← К списку постов</Link>
      </div>
    );
  }

  function handleDelete() {
    deletePost(post.id);
    navigate("/");
  }

  return (
    <>
      <Link to="/" className="back">← Все посты</Link>
      <article className="post card">
        <header>
          <h1>{post.title}</h1>
        </header>
        <time dateTime={post.createdAt}>Опубликовано {formatDate(post.createdAt)}</time>
        <p className="post-body">{post.body}</p>
        <button className="btn btn-danger" onClick={handleDelete}>
          Удалить
        </button>
      </article>
    </>
  );
}

export default PostPage;
