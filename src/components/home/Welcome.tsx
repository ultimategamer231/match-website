import Link from "next/link";
import type { HomePage, SiteSettings } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import styles from "./Welcome.module.css";

export function Welcome({ welcome, mission }: { welcome: HomePage["welcome"]; mission: SiteSettings["mission"] }) {
  return (
    <section className={styles.section} aria-labelledby="welcome-heading">
      <Container className={styles.grid}>
        <h2 id="welcome-heading" className={styles.heading}>
          {welcome.headingLines.map((line) => (
            <span key={line} className={styles.line}>
              {line}{" "}
            </span>
          ))}
        </h2>
        <div className={styles.body}>
          <p className={styles.approach}>{welcome.approach}</p>
          <div className={styles.mission}>
            <h3 className={styles.missionHeading}>Our mission</h3>
            <p>{mission.text}</p>
          </div>
          <Link href={welcome.aboutLink.href} className={styles.more}>
            {welcome.aboutLink.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}
