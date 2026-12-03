import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { editCancelled, productUpdated } from "../store/productsSlice";
import { formatMoney, normalizeProduct, validateProduct } from "../validation";

// Строка таблицы в режиме редактирования. Монтируется заново при каждом входе
// в редактирование, поэтому начальные значения берутся прямо из продукта.
// Черновик правки — локальное состояние формы, в стор попадает только по «Сохранить».
function EditableRow({ index, product }) {
  const dispatch = useDispatch();
  const [values, setValues] = useState({
    name: product.name,
    price: String(product.price),
    quantity: String(product.quantity),
  });
  const firstInputRef = useRef(null);

  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  const errors = validateProduct(values);
  const isValid = Object.keys(errors).length === 0;
  const preview = isValid ? normalizeProduct(values) : null;

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function save() {
    if (isValid) dispatch(productUpdated({ id: product.id, changes: normalizeProduct(values) }));
  }

  function onCancel() {
    dispatch(editCancelled());
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") save(); // Enter — сохранить
    if (e.key === "Escape") onCancel(); // Esc — отменить
  }

  const input = (name, props = {}) => (
    <td>
      <input
        name={name}
        value={values[name]}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className={errors[name] ? "invalid" : ""}
        aria-invalid={Boolean(errors[name])}
        {...props}
      />
      {errors[name] && <span className="error small">{errors[name]}</span>}
    </td>
  );

  return (
    <tr className="editing">
      <td>{index}</td>
      {input("name", { ref: firstInputRef, "aria-label": "Название" })}
      {input("price", { inputMode: "decimal", "aria-label": "Цена" })}
      {input("quantity", { inputMode: "numeric", "aria-label": "Количество" })}
      <td>{preview ? formatMoney(preview.price * preview.quantity) : "—"}</td>
      <td className="actions">
        <button className="btn btn-primary" onClick={save} disabled={!isValid}>
          Сохранить
        </button>
        <button className="btn" onClick={onCancel}>
          Отмена
        </button>
      </td>
    </tr>
  );
}

export default EditableRow;
