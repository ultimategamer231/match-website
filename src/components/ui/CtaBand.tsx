import Image from "next/image";
import type { Cta } from "@/lib/content/schemas";
import { getImage } from "@/content/images";
import { ButtonLink, ButtonRow } from "./Button";
import { Container } from "./Container";
import styles from "./CtaBand.module.css";

/** Green call-to-action band, optionally with the logo in an arch panel (home page). */
export function CtaBand({ cta, withLogo = false, large = false }: { cta: Cta; withLogo?: boolean; large?: boolean }) {
  const logo = getImage("logo");
  return (
    <section className={`${styles.band} ${withLogo ? styles.withLogo : ""}`} aria-labelledby="cta-heading">
      <Container className={styles.inner}>
        <div className={styles.text}>
          <h2 id="cta-heading" className={`${styles.heading} ${large ? styles.large : ""}`}>
            {cta.heading}
          </h2>
          <p className={styles.lead}>{cta.text}</p>
          <ButtonRow className={styles.buttons}>
            <ButtonLink href={cta.primary.href} variant="gold" size="large">
              {cta.primary.label}
            </ButtonLink>
            <ButtonLink href={cta.secondary.href} variant="white" size="large">
              {cta.secondary.label}
            </ButtonLink>
          </ButtonRow>
        </div>
        {withLogo && (
          <div className={styles.logoPanel}>
            <Image src={logo.src} alt={logo.alt} sizes="(max-width: 820px) 182px, 312px" className={styles.logo} />
          </div>
        )}
      </Container>
    </section>
  );
}
