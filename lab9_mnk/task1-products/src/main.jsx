import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App.jsx";
import { store } from "./store";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Provider делает Redux-стор доступным всем компонентам приложения */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
