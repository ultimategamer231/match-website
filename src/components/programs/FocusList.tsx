import styles from "./FocusList.module.css";

/** Focus areas: plain bullets (overview) or tick tiles (program pages). */
export function FocusList({ items, variant }: { items: string[]; variant: "bullets" | "tiles" }) {
  if (variant === "bullets") {
    return (
      <ul className={styles.bullets}>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    );
  }
  return (
    <ul className={styles.tiles}>
      {items.map((i) => (
        <li key={i} className={styles.tile}>
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={styles.tick}>
            <path d="M4 14l6 6L22 6" />
          </svg>
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}
