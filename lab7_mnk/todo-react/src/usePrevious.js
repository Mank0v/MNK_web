import { useEffect, useRef } from "react";

// Хук возвращает значение из предыдущего рендера
export default function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}
