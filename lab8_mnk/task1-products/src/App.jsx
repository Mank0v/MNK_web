import { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import { formatMoney } from "./validation";

const STORAGE_KEY = "lab8-products";

const INITIAL = [
  { id: 1, name: "Молоко", price: 2.49, quantity: 2 },
  { id: 2, name: "Хлеб", price: 1.35, quantity: 1 },
  { id: 3, name: "Яблоки", price: 3.9, quantity: 3 },
];

function loadProducts() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : INITIAL;
  } catch {
    return INITIAL;
  }
}

function App() {
  const [products, setProducts] = useState(loadProducts);
  // id строки, которая сейчас редактируется (null — никакая)
  const [editingId, setEditingId] = useState(null);

  // Сохраняем список между перезагрузками страницы
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  function addProduct(product) {
    setProducts((prev) => [...prev, { ...product, id: Date.now() }]);
  }

  function updateProduct(id, data) {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    setEditingId(null);
  }

  function deleteProduct(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (editingId === id) setEditingId(null);
  }

  // Итог пересчитывается при каждом изменении списка
  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <main className="container">
      <h1>Калькулятор продуктов</h1>

      <ProductForm onAdd={addProduct} />

      <ProductTable
        products={products}
        editingId={editingId}
        onStartEdit={setEditingId}
        onCancelEdit={() => setEditingId(null)}
        onSave={updateProduct}
        onDelete={deleteProduct}
      />

      <p className="total">
        Итого: <strong>{formatMoney(total)}</strong>
      </p>
      <p className="hint">Дважды кликните по строке, чтобы её отредактировать.</p>
    </main>
  );
}

export default App;
