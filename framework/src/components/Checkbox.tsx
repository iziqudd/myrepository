import type { InputHTMLAttributes } from "react";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  label: string;
}

export function Checkbox({ id, label, ...rest }: CheckboxProps) {
  return (
    <label className="checkbox">
      <input type="checkbox" id={id} name={id} {...rest} />
      {label}
    </label>
  );
}
