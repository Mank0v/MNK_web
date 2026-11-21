import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="card">
      <h1>404</h1>
      <p>Такой страницы нет.</p>
      <Link to="/">На главную</Link>
    </div>
  );
}

export default NotFoundPage;
