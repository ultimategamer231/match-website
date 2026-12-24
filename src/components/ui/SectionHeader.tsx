import Link from "next/link";
import styles from "./SectionHeader.module.css";

type Props = {
  id?: string;
  title: string;
  link?: { href: string; label: string };
  tone?: "blue" | "navy";
};

/** Section heading (H2) with an optional "See all" link on the right. */
export function SectionHeader({ id, title, link, tone = "blue" }: Props) {
  return (
    <div className={styles.header}>
      <h2 id={id} className={`${styles.title} ${styles[tone]}`}>
        {title}
      </h2>
      {link && (
        <Link href={link.href} className={`${styles.link} ${styles[tone]}`}>
          {link.label}
        </Link>
      )}
    </div>
  );
}
