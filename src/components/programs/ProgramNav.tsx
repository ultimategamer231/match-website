import Link from "next/link";
import type { Program } from "@/lib/content";
import { ProgramIcon } from "@/components/ui/ProgramIcon";
import styles from "./ProgramNav.module.css";

/** Side menu of the five programs on each program page; the current one is marked. */
export function ProgramNav({ programs, current, heading }: { programs: Program[]; current: string; heading: string }) {
  return (
    <nav aria-labelledby="program-nav-heading" className={styles.nav}>
      <h2 id="program-nav-heading" className={styles.heading}>
        {heading}
      </h2>
      {programs.map((p) => {
        const isCurrent = p.slug === current;
        return (
          <Link
            key={p.slug}
            href={`/programs/${p.slug}`}
            className={`${styles.link} ${isCurrent ? styles.current : ""}`}
            aria-current={isCurrent ? "page" : undefined}
          >
            <ProgramIcon icon={p.icon} size={40} className={styles.icon} />
            <span>{p.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
