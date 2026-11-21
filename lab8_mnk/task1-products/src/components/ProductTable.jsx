import ProductRow from "./ProductRow";

function ProductTable({ products, editingId, onStartEdit, onCancelEdit, onSave, onDelete }) {
  if (products.length === 0) {
    return <p className="empty">Список покупок пуст — добавьте первый продукт.</p>;
  }

  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Название</th>
          <th>Цена</th>
          <th>Кол-во</th>
          <th>Сумма</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product, index) => (
          <ProductRow
            key={product.id}
            index={index + 1}
            product={product}
            isEditing={editingId === product.id}
            onStartEdit={() => onStartEdit(product.id)}
            onCancelEdit={onCancelEdit}
            onSave={(data) => onSave(product.id, data)}
            onDelete={() => onDelete(product.id)}
          />
        ))}
      </tbody>
    </table>
  );
}

export default ProductTable;
