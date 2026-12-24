import type { Metadata } from "next";
import Link from "next/link";
import { getPrograms } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { ButtonLink, ButtonRow } from "@/components/ui/Button";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <section className={styles.banner} aria-labelledby="page-title">
        <Container className={styles.inner}>
          <p className={styles.code}>Error 404</p>
          <h1 id="page-title" className={styles.title}>
            Page not found
          </h1>
          <p className={styles.intro}>The page you are looking for may have moved, or the address may be mistyped.</p>
          <ButtonRow>
            <ButtonLink href="/" variant="gold" size="large">
              Go to the home page
            </ButtonLink>
            <ButtonLink href="/contact-us" variant="outlineWhite" size="large">
              Contact us
            </ButtonLink>
          </ButtonRow>
        </Container>
      </section>
      <section className={styles.links} aria-labelledby="programs-heading">
        <Container>
          <h2 id="programs-heading" className={styles.h2}>
            Our programs
          </h2>
          <ul className={styles.list}>
            {getPrograms().map((p) => (
              <li key={p.slug}>
                <Link href={`/programs/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
