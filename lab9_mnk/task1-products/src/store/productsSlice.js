import { createSelector, createSlice } from "@reduxjs/toolkit";

const INITIAL_ITEMS = [
  { id: 1, name: "Молоко", price: 2.49, quantity: 2 },
  { id: 2, name: "Хлеб", price: 1.35, quantity: 1 },
  { id: 3, name: "Яблоки", price: 3.9, quantity: 3 },
];

const initialState = {
  items: INITIAL_ITEMS,
  // id строки, которая сейчас редактируется (null — никакая)
  editingId: null,
};

// Слайс продуктов: состояние + редьюсеры + сгенерированные action creators.
// Внутри редьюсеров Toolkit (Immer) позволяет «мутировать» state — на деле создаётся новая копия.
const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    productAdded: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      // prepare формирует payload: id генерируется здесь, а не в редьюсере (редьюсер должен быть чистым)
      prepare(product) {
        return { payload: { ...product, id: Date.now() } };
      },
    },
    productUpdated(state, action) {
      const { id, changes } = action.payload;
      const product = state.items.find((p) => p.id === id);
      if (product) Object.assign(product, changes);
      state.editingId = null;
    },
    productDeleted(state, action) {
      state.items = state.items.filter((p) => p.id !== action.payload);
      if (state.editingId === action.payload) state.editingId = null;
    },
    editStarted(state, action) {
      state.editingId = action.payload;
    },
    editCancelled(state) {
      state.editingId = null;
    },
  },
});

export const { productAdded, productUpdated, productDeleted, editStarted, editCancelled } =
  productsSlice.actions;

export default productsSlice.reducer;

// Селекторы
export const selectProducts = (state) => state.products.items;
export const selectEditingId = (state) => state.products.editingId;

// Мемоизированный селектор: итог пересчитывается только при изменении списка продуктов
export const selectTotal = createSelector([selectProducts], (items) =>
  items.reduce((sum, p) => sum + p.price * p.quantity, 0),
);
