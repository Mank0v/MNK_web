import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { postDeleted } from "../store/postsSlice";
import { formatDate } from "../utils";

const PREVIEW_LENGTH = 150;

// Карточка поста в списке: краткий текст и ссылка на полную страницу
function PostItem({ post }) {
  const dispatch = useDispatch();
  const preview =
    post.body.length > PREVIEW_LENGTH ? post.body.slice(0, PREVIEW_LENGTH).trimEnd() + "…" : post.body;

  return (
    <article className="post card">
      <header>
        <h3>
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h3>
        <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
      </header>
      <p className="post-body post-preview">{preview}</p>
      <div className="actions">
        <Link to={`/posts/${post.id}`} className="btn">Читать</Link>
        <button className="btn btn-danger" onClick={() => dispatch(postDeleted(post.id))}>
          Удалить
        </button>
      </div>
    </article>
  );
}

export default PostItem;
