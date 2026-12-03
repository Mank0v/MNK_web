import { useState } from "react";
import { useDispatch } from "react-redux";
import { productAdded } from "../store/productsSlice";
import { normalizeProduct, validateProduct } from "../validation";

const EMPTY = { name: "", price: "", quantity: "1" };

// Значения полей и ошибки — локальное состояние формы; в Redux отправляется только готовый продукт
function ProductForm() {
  const dispatch = useDispatch();
  const [values, setValues] = useState(EMPTY);
  // touched — поля, с которыми пользователь уже взаимодействовал
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validateProduct(values);
  const isValid = Object.keys(errors).length === 0;
  const showError = (field) => (touched[field] || submitted) && errors[field];

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (!isValid) return;
    dispatch(productAdded(normalizeProduct(values)));
    setValues(EMPTY);
    setTouched({});
    setSubmitted(false);
  }

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={`product-${name}`}>{label}</label>
      <input
        id={`product-${name}`}
        name={name}
        value={values[name]}
        onChange={handleChange}
        onBlur={handleBlur}
        className={showError(name) ? "invalid" : ""}
        aria-invalid={Boolean(showError(name))}
        autoComplete="off"
        {...props}
      />
      <span className="error">{showError(name) || " "}</span>
    </div>
  );

  return (
    <form className="product-form" onSubmit={handleSubmit} noValidate>
      {field("name", "Название", { placeholder: "Например, сыр" })}
      {field("price", "Цена за единицу", { placeholder: "0.00", inputMode: "decimal" })}
      {field("quantity", "Количество", { inputMode: "numeric" })}
      <button type="submit" className="btn btn-primary" disabled={submitted && !isValid}>
        Добавить
      </button>
    </form>
  );
}

export default ProductForm;
