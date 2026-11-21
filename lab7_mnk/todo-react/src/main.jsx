import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Начальные данные — задачи, которые видны при первом запуске
const DATA = [
  { id: "todo-0", name: "Поесть", completed: true },
  { id: "todo-1", name: "Поспать", completed: false },
  { id: "todo-2", name: "Повторить", completed: false },
];

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App tasks={DATA} />
  </StrictMode>,
);
