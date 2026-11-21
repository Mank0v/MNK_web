import { Link } from "react-router-dom";
import PostItem from "./PostItem";

function PostList({ posts, onDelete }) {
  if (posts.length === 0) {
    return (
      <p className="empty">
        Постов пока нет. <Link to="/new">Добавить первый пост</Link>
      </p>
    );
  }
  return posts.map((post) => <PostItem key={post.id} post={post} onDelete={onDelete} />);
}

export default PostList;
