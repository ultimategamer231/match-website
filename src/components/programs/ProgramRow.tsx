import Link from "next/link";
import type { Program } from "@/lib/content";
import { ContentImage } from "@/components/ui/ContentImage";
import { ProgramIcon } from "@/components/ui/ProgramIcon";
import { FocusList } from "./FocusList";
import styles from "./ProgramRow.module.css";

/** One program on the overview page. Rows alternate the arch side. */
export function ProgramRow({ program, flip, moreLabel }: { program: Program; flip: boolean; moreLabel: string }) {
  return (
    <article className={`${styles.row} ${flip ? styles.flip : ""}`} aria-labelledby={`program-${program.slug}`}>
      <ContentImage
        id={program.overviewImage}
        position={program.overviewImageFocus}
        labelPosition={flip ? "left" : "right"}
        sizes="(max-width: 820px) 100vw, 620px"
        className={styles.image}
      />
      <div className={styles.text}>
        <div className={styles.titleRow}>
          <ProgramIcon icon={program.icon} size={68} />
          <h2 id={`program-${program.slug}`} className={styles.title}>
            {program.title}
          </h2>
        </div>
        <p className={styles.summary}>{program.summary}</p>
        <FocusList items={program.focus} variant="bullets" />
        <Link href={`/programs/${program.slug}`} className={styles.more}>
          {moreLabel}
          <span className="visually-hidden">: {program.title}</span>
        </Link>
      </div>
    </article>
  );
}
