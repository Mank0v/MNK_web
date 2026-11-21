import PostList from "../components/PostList";
import { usePosts } from "../context/PostsContext";

function PostsPage() {
  const { posts, deletePost } = usePosts();
  return (
    <>
      <h1>Все посты ({posts.length})</h1>
      <PostList posts={posts} onDelete={deletePost} />
    </>
  );
}

export default PostsPage;
