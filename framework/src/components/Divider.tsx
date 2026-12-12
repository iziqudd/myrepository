import type { ReactNode } from "react";

export function Divider({ children }: { children: ReactNode }) {
  return <p className="divider">{children}</p>;
}
