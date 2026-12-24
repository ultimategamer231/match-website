import type { ReactNode } from "react";
import styles from "./Placeholder.module.css";

type Props = {
  children: ReactNode;
  /** box: large panel; inline: compact box; onDark: outlined chip for dark backgrounds. */
  variant?: "box" | "inline" | "onDark";
  as?: "p" | "div" | "span";
  className?: string;
};

/** Content MATCH has not supplied yet. Never replace with invented details. */
export function Placeholder({ children, variant = "box", as: Tag = "p", className }: Props) {
  return (
    <Tag className={[styles.placeholder, styles[variant], className].filter(Boolean).join(" ")} data-status="placeholder">
      {children}
    </Tag>
  );
}
