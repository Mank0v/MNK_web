import { formatMoney } from "../validation";
import EditableRow from "./EditableRow";

function ProductRow({ index, product, isEditing, onStartEdit, onCancelEdit, onSave, onDelete }) {
  if (isEditing) {
    return <EditableRow index={index} product={product} onSave={onSave} onCancel={onCancelEdit} />;
  }

  // Обычная строка: двойной клик по ней включает режим редактирования
  return (
    <tr onDoubleClick={onStartEdit} title="Двойной клик — редактировать">
      <td>{index}</td>
      <td>{product.name}</td>
      <td>{formatMoney(product.price)}</td>
      <td>{product.quantity}</td>
      <td>{formatMoney(product.price * product.quantity)}</td>
      <td className="actions">
        <button className="btn" onClick={onStartEdit}>
          Изменить
        </button>
        <button className="btn btn-danger" onClick={onDelete}>
          Удалить
        </button>
      </td>
    </tr>
  );
}

export default ProductRow;
