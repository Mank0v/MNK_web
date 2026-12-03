import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { postAdded } from "../store/postsSlice";

function NewPostPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleCreate(data) {
    // dispatch возвращает action — из его payload берём id созданного поста
    const { payload: post } = dispatch(postAdded(data));
    navigate(`/posts/${post.id}`); // после публикации открываем созданный пост
  }

  return <PostForm onCreate={handleCreate} />;
}

export default NewPostPage;
