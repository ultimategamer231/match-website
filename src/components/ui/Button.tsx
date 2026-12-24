import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "gold" | "outlineWhite" | "white" | "blue" | "navy";

type Props = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  /** large = 56px tall (main actions); default = 52px. */
  size?: "default" | "large";
  className?: string;
};

export function ButtonLink({ href, children, variant = "blue", size = "default", className }: Props) {
  return (
    <Link href={href} className={[styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ")}>
      {children}
    </Link>
  );
}

export function ButtonRow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={[styles.row, className].filter(Boolean).join(" ")}>{children}</div>;
}
