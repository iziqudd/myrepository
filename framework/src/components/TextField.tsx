import { useEffect, useRef, type InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  invalid?: boolean;
  /** Меняется при каждой новой ошибке: по нему поле «дрожит» заново */
  shakeKey?: number;
}

export function TextField({ id, label, invalid = false, shakeKey = 0, ...rest }: TextFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const input = inputRef.current;
    if (!input || shakeKey === 0 || !invalid) return;

    input.classList.remove("shake");
    void input.offsetWidth; // перезапуск CSS-анимации
    input.classList.add("shake");
  }, [shakeKey, invalid]);

  return (
    <>
      <label className="hidden" htmlFor={id}>
        {label}
      </label>
      <input
        ref={inputRef}
        id={id}
        name={id}
        placeholder={label}
        aria-invalid={invalid ? "true" : undefined}
        {...rest}
      />
    </>
  );
}
