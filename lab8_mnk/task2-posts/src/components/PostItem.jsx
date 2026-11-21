import { formatDate } from "../utils";

function PostItem({ post, onDelete }) {
  return (
    <article className="post card">
      <header>
        <h3>{post.title}</h3>
        <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
      </header>
      <p className="post-body">{post.body}</p>
      <button className="btn btn-danger" onClick={() => onDelete(post.id)}>
        Удалить
      </button>
    </article>
  );
}

export default PostItem;
