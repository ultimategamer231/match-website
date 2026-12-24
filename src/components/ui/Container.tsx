import type { ReactNode } from "react";
import styles from "./Container.module.css";

/** Content column: 1312px wide, 64px side padding (20px on phones). */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={[styles.container, className].filter(Boolean).join(" ")}>{children}</div>;
}
