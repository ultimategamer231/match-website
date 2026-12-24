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

/** stretch: buttons go full width on phones (home page only, as in the mock-up). */
export function ButtonRow({ children, className, stretch }: { children: ReactNode; className?: string; stretch?: boolean }) {
  return <div className={[styles.row, stretch ? styles.stretch : "", className].filter(Boolean).join(" ")}>{children}</div>;
}
