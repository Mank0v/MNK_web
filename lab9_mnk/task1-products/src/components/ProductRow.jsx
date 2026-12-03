import { useDispatch } from "react-redux";
import { editStarted, productDeleted } from "../store/productsSlice";
import { formatMoney } from "../validation";
import EditableRow from "./EditableRow";

function ProductRow({ index, product, isEditing }) {
  const dispatch = useDispatch();

  if (isEditing) {
    return <EditableRow index={index} product={product} />;
  }

  const startEdit = () => dispatch(editStarted(product.id));

  // Обычная строка: двойной клик по ней включает режим редактирования
  return (
    <tr onDoubleClick={startEdit} title="Двойной клик — редактировать">
      <td>{index}</td>
      <td>{product.name}</td>
      <td>{formatMoney(product.price)}</td>
      <td>{product.quantity}</td>
      <td>{formatMoney(product.price * product.quantity)}</td>
      <td className="actions">
        <button className="btn" onClick={startEdit}>
          Изменить
        </button>
        <button className="btn btn-danger" onClick={() => dispatch(productDeleted(product.id))}>
          Удалить
        </button>
      </td>
    </tr>
  );
}

export default ProductRow;
