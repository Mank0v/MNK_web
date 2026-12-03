// Общая валидация продукта — используется и формой добавления, и редактированием строки.
// Возвращает объект ошибок: { name?, price?, quantity? }. Пустой объект — данные корректны.
export function validateProduct({ name, price, quantity }) {
  const errors = {};

  const trimmed = String(name).trim();
  if (!trimmed) {
    errors.name = "Введите название";
  } else if (trimmed.length < 2) {
    errors.name = "Минимум 2 символа";
  } else if (trimmed.length > 50) {
    errors.name = "Максимум 50 символов";
  }

  const priceStr = String(price).trim().replace(",", ".");
  const priceNum = Number(priceStr);
  if (priceStr === "") {
    errors.price = "Введите цену";
  } else if (!Number.isFinite(priceNum)) {
    errors.price = "Цена должна быть числом";
  } else if (priceNum <= 0) {
    errors.price = "Цена должна быть больше 0";
  } else if (!/^\d+(\.\d{1,2})?$/.test(priceStr)) {
    errors.price = "Не более 2 знаков после запятой";
  } else if (priceNum > 1_000_000) {
    errors.price = "Слишком большая цена";
  }

  const qtyStr = String(quantity).trim();
  const qtyNum = Number(qtyStr);
  if (qtyStr === "") {
    errors.quantity = "Введите количество";
  } else if (!/^\d+$/.test(qtyStr)) {
    errors.quantity = "Введите целое положительное число";
  } else if (qtyNum < 1) {
    errors.quantity = "Минимум 1";
  } else if (qtyNum > 10_000) {
    errors.quantity = "Максимум 10 000";
  }

  return errors;
}

// Приводит строковые значения формы к данным продукта
export function normalizeProduct({ name, price, quantity }) {
  return {
    name: String(name).trim(),
    price: Number(String(price).trim().replace(",", ".")),
    quantity: Number(String(quantity).trim()),
  };
}

export const formatMoney = (value) =>
  value.toLocaleString("ru-RU", { style: "currency", currency: "BYN" });
