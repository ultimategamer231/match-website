import Image from "next/image";
import type { Cta } from "@/lib/content/schemas";
import { getImage } from "@/content/images";
import { ButtonLink, ButtonRow } from "./Button";
import { Container } from "./Container";
import styles from "./CtaBand.module.css";

type Props = {
  cta: Cta;
  /** home: large heading with the logo in an arch panel. compact: inner pages. */
  variant?: "home" | "compact";
};

/** Green call-to-action band at the end of a page. */
export function CtaBand({ cta, variant = "compact" }: Props) {
  const logo = getImage("logo");
  const home = variant === "home";
  return (
    <section className={`${styles.band} ${styles[variant]}`} aria-labelledby="cta-heading">
      <Container className={styles.inner}>
        <div className={styles.text}>
          <h2 id="cta-heading" className={styles.heading}>
            {cta.heading}
          </h2>
          <p className={styles.lead}>{cta.text}</p>
          {home && <CtaButtons cta={cta} stretch />}
        </div>
        {home ? (
          <div className={styles.logoPanel}>
            <Image src={logo.src} alt={logo.alt} sizes="(max-width: 820px) 182px, 312px" className={styles.logo} />
          </div>
        ) : (
          <CtaButtons cta={cta} />
        )}
      </Container>
    </section>
  );
}

function CtaButtons({ cta, stretch }: { cta: Cta; stretch?: boolean }) {
  return (
    <ButtonRow className={styles.buttons} stretch={stretch}>
      <ButtonLink href={cta.primary.href} variant="gold" size="large">
        {cta.primary.label}
      </ButtonLink>
      <ButtonLink href={cta.secondary.href} variant="white" size="large">
        {cta.secondary.label}
      </ButtonLink>
    </ButtonRow>
  );
}
