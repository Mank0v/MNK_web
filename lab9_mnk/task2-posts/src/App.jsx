import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

// Главный компонент: объединяет два независимых компонента.
// Состояние хранится в Redux-сторе, каждый компонент сам подключается к нему.
function App() {
  return (
    <main className="container">
      <h1>Посты</h1>
      <PostForm />
      <PostList />
    </main>
  );
}

export default App;
