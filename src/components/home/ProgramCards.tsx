import Link from "next/link";
import type { Program } from "@/lib/content";
import { ProgramIcon } from "@/components/ui/ProgramIcon";
import styles from "./ProgramCards.module.css";

/** Five arch-topped cards, each opening its program page (brief F-03). */
export function ProgramCards({ programs }: { programs: Program[] }) {
  return (
    <ul className={styles.grid}>
      {programs.map((p) => (
        <li key={p.slug}>
          <Link href={`/programs/${p.slug}`} className={styles.card}>
            <ProgramIcon icon={p.icon} className={styles.icon} />
            <span className={styles.text}>
              <span className={styles.title}>{p.title}</span>
              <span className={styles.desc}>{p.cardText}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
