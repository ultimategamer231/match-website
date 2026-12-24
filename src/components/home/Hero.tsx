import type { HomePage } from "@/lib/content";
import { ButtonLink, ButtonRow } from "@/components/ui/Button";
import { ContentImage } from "@/components/ui/ContentImage";
import styles from "./Hero.module.css";

export function Hero({ hero }: { hero: HomePage["hero"] }) {
  const [primary, ...others] = hero.buttons;
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <ContentImage id={hero.image} sizes="(max-width: 820px) 100vw, 70vw" className={styles.picture} preload />
      <div className={styles.panel}>
        <h1 id="hero-heading" className={styles.heading}>
          {hero.heading}
        </h1>
        <p className={styles.text}>{hero.text}</p>
        <ButtonRow className={styles.buttons} stretch>
          {primary && (
            <ButtonLink href={primary.href} variant="gold" size="large">
              {primary.label}
            </ButtonLink>
          )}
          {others.map((b) => (
            <ButtonLink key={b.href} href={b.href} variant="outlineWhite">
              {b.label}
            </ButtonLink>
          ))}
        </ButtonRow>
      </div>
    </section>
  );
}
