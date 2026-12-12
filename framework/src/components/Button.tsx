import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type Variant = "default" | "main" | "audio";

const VARIANT_CLASS: Record<Variant, string> = {
  default: "btn",
  main: "btn btn-main",
  audio: "btn btn-audio",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };

export function Button({ variant = "default", type = "button", ...rest }: ButtonProps) {
  return <button className={VARIANT_CLASS[variant]} type={type} {...rest} />;
}

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: Variant;
};

// Ссылка, оформленная как кнопка
export function LinkButton({ variant = "default", ...rest }: LinkButtonProps) {
  return <a className={VARIANT_CLASS[variant]} {...rest} />;
}
