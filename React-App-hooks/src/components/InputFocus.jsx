import { useRef } from "react";

function InputFocus() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <div>
      <input ref={inputRef} placeholder="Enter Name" />

      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

export default InputFocus;
