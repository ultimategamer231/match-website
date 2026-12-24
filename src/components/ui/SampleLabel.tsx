import styles from "./SampleLabel.module.css";

/** Shown on every sample illustration until a real photo replaces it. */
export function SampleLabel({ position = "left", children = "Sample image" }: { position?: "left" | "right"; children?: string }) {
  return <span className={`${styles.label} ${styles[position]}`}>{children}</span>;
}
