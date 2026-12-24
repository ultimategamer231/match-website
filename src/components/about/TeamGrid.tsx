import type { TeamMember } from "@/lib/content";
import { ContentImage } from "@/components/ui/ContentImage";
import styles from "./TeamGrid.module.css";

export function TeamGrid({ members }: { members: TeamMember[] }) {
  return (
    <ul className={styles.grid}>
      {members.map((m) => (
        <li key={m.id} className={styles.member} data-status={m.status}>
          <div className={styles.photoWrap}>
            <ContentImage id={m.headshot} sizes="(max-width: 820px) 100vw, 310px" className={styles.photo} />
            {m.status !== "approved" && <span className={styles.photoLabel}>Photo to come</span>}
          </div>
          <h3 className={styles.name}>{m.name.value}</h3>
          <p>{m.role.value}</p>
          {m.bio && <p className={styles.bio}>{m.bio.value}</p>}
        </li>
      ))}
    </ul>
  );
}
