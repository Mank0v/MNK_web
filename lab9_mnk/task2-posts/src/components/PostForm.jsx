import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { postAdded } from "../store/postsSlice";

function validate({ title, body }) {
  const errors = {};
  if (!title.trim()) errors.title = "Введите название";
  else if (title.trim().length > 100) errors.title = "Максимум 100 символов";
  if (!body.trim()) errors.body = "Введите текст поста";
  else if (body.trim().length < 5) errors.body = "Минимум 5 символов";
  return errors;
}

// Поля и ошибки — локальное состояние формы; в стор отправляется только готовый пост
function PostForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate({ title, body });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    dispatch(postAdded({ title: title.trim(), body: body.trim() }));
    setTitle("");
    setBody("");
    titleRef.current.focus();
  }

  return (
    <form className="post-form card" onSubmit={handleSubmit} noValidate>
      <h2>Новый пост</h2>

      <label htmlFor="post-title">Название</label>
      <input
        id="post-title"
        ref={titleRef}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className={errors.title ? "invalid" : ""}
        placeholder="О чём пост?"
      />
      {errors.title && <span className="error">{errors.title}</span>}

      <label htmlFor="post-body">Текст</label>
      <textarea
        id="post-body"
        rows={5}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        className={errors.body ? "invalid" : ""}
        placeholder="Текст поста..."
      />
      {errors.body && <span className="error">{errors.body}</span>}

      <button type="submit" className="btn btn-primary">
        Опубликовать
      </button>
    </form>
  );
}

export default PostForm;
