import { useSelector } from "react-redux";
import PostList from "../components/PostList";
import { selectPosts } from "../store/postsSlice";

function PostsPage() {
  const posts = useSelector(selectPosts);

  return (
    <>
      <h1>Все посты ({posts.length})</h1>
      <PostList posts={posts} />
    </>
  );
}

export default PostsPage;
