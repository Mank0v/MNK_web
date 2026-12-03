import { useSelector } from "react-redux";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import { selectTotal } from "./store/productsSlice";
import { formatMoney } from "./validation";

function App() {
  // Итог берётся из мемоизированного селектора и пересчитывается при любом изменении списка
  const total = useSelector(selectTotal);

  return (
    <main className="container">
      <h1>Калькулятор продуктов</h1>
      <ProductForm />
      <ProductTable />
      <p className="total">
        Итого: <strong>{formatMoney(total)}</strong>
      </p>
      <p className="hint">Дважды кликните по строке, чтобы её отредактировать.</p>
    </main>
  );
}

export default App;
