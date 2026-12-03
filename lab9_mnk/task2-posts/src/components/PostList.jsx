import { useSelector } from "react-redux";
import { selectPosts } from "../store/postsSlice";
import PostItem from "./PostItem";

function PostList() {
  const posts = useSelector(selectPosts);

  return (
    <section className="post-list">
      <h2>Все посты ({posts.length})</h2>
      {posts.length === 0 ? (
        <p className="empty">Постов пока нет.</p>
      ) : (
        posts.map((post) => <PostItem key={post.id} post={post} />)
      )}
    </section>
  );
}

export default PostList;
