function FilterButton(props) {
  return (
    <button
      type="button"
      className="btn toggle-btn"
      aria-pressed={props.isPressed}
      onClick={() => props.setFilter(props.name)}>
      <span className="visually-hidden">Показать </span>
      <span>{props.label}</span>
      <span className="visually-hidden"> задачи</span>
    </button>
  );
}

export default FilterButton;
