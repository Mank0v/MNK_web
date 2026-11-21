import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { usePosts } from "../context/PostsContext";

function NewPostPage() {
  const { addPost } = usePosts();
  const navigate = useNavigate();

  function handleCreate(data) {
    const post = addPost(data);
    navigate(`/posts/${post.id}`); // после публикации открываем созданный пост
  }

  return <PostForm onCreate={handleCreate} />;
}

export default NewPostPage;
