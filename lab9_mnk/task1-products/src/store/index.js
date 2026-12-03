import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";

const STORAGE_KEY = "lab9-products";

// Загружаем сохранённый список продуктов (если он есть) как начальное состояние стора
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return undefined;
    return { products: { items: saved, editingId: null } };
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
  preloadedState: loadState(),
});

// Сохраняем список между перезагрузками страницы — только когда он действительно изменился
let lastItems = store.getState().products.items;
store.subscribe(() => {
  const { items } = store.getState().products;
  if (items !== lastItems) {
    lastItems = items;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
});
