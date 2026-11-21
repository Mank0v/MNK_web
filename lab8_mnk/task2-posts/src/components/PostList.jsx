import PostItem from "./PostItem";

function PostList({ posts, onDelete }) {
  return (
    <section className="post-list">
      <h2>Все посты ({posts.length})</h2>
      {posts.length === 0 ? (
        <p className="empty">Постов пока нет.</p>
      ) : (
        posts.map((post) => <PostItem key={post.id} post={post} onDelete={onDelete} />)
      )}
    </section>
  );
}

export default PostList;
