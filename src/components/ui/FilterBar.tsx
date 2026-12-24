"use client";

import styles from "./FilterBar.module.css";

type Props = {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
};

/** Pill toggle buttons. aria-pressed tells screen readers which one is on. */
export function FilterBar({ label, options, value, onChange }: Props) {
  return (
    <div role="group" aria-label={label} className={styles.group}>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={o === value} className={styles.pill} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}
