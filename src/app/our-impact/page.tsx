import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getImpact, getImpactPage } from "@/lib/content";
import { PageBanner } from "@/components/layout/PageBanner";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { CtaBand } from "@/components/ui/CtaBand";
import { Placeholder } from "@/components/ui/Placeholder";
import { SampleLabel } from "@/components/ui/SampleLabel";
import styles from "./page.module.css";

const page = getImpactPage();

export const metadata: Metadata = pageMetadata({ title: page.seo.title, description: page.seo.description, path: "/our-impact" });

function SampleBadge() {
  return <span className={styles.badge}>Sample data, not real MATCH results</span>;
}

export default function ImpactPage() {
  const impact = getImpact();
  const anySample = [...impact.results, ...impact.projects].some((i) => i.status === "sample");
  const tones = [styles.toneGold, styles.toneGreen, styles.toneBlue];

  return (
    <>
      <PageBanner title={page.banner.title} intro={page.banner.intro} crumbs={[{ label: "Home", href: "/" }, { label: page.banner.title }]} />

      <section className={styles.results} aria-labelledby="results-heading">
        <Container className={styles.stack}>
          <h2 id="results-heading" className={styles.h2}>
            {page.headings.results}
          </h2>
          {anySample && <p className={styles.sampleNote}>{impact.sampleNote}</p>}
          <ul className={styles.resultGrid}>
            {impact.results.map((r, i) => (
              <li key={i} className={`${styles.result} ${tones[i % 3]}`} data-status={r.status}>
                {r.status === "sample" && <SampleBadge />}
                <p className={styles.figure}>{r.figure}</p>
                <p className={styles.measure}>{r.measure}</p>
                <p className={styles.source}>
                  Period: {r.period}
                  <br />
                  Source: {r.source}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className={styles.projects} aria-labelledby="projects-heading">
        <Container className={styles.stack}>
          <h2 id="projects-heading" className={styles.h2}>
            {page.headings.projects}
          </h2>
          <div className={styles.projectGrid}>
            {impact.projects.map((p, i) => (
              <article key={i} className={styles.project} data-status={p.status}>
                <ContentImage id={p.image} position={p.imageFocus} sizes="(max-width: 820px) 100vw, 640px" className={styles.projectImage} />
                {p.status === "sample" && <SampleBadge />}
                <h3 className={styles.projectTitle}>{p.title}</h3>
                <dl className={styles.facts}>
                  {(
                    [
                      ["Program", p.program],
                      ["Location", p.location],
                      ["Dates", p.dates],
                      ["Objective", p.objective],
                      ["Activities", p.activities],
                      ["Results", p.results],
                    ] as const
                  ).map(([term, value]) => (
                    <div key={term} className={styles.fact}>
                      <dt>{term}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.coverage} aria-labelledby="coverage-heading">
        <Container className={styles.coverageGrid}>
          <div className={styles.coverageText}>
            <h2 id="coverage-heading" className={styles.h2}>
              {page.headings.coverage}
            </h2>
            <p className={styles.lead}>{impact.coverage.text}</p>
            {impact.coverage.communities.status === "approved" ? (
              <p>{impact.coverage.communities.value}</p>
            ) : (
              <Placeholder>{impact.coverage.communities.value}</Placeholder>
            )}
          </div>
          <div className={styles.mapWrap}>
            <ContentImage id={impact.coverage.map} sizes="(max-width: 820px) 100vw, 620px" className={styles.map} />
            <SampleLabel>{impact.coverage.mapLabel}</SampleLabel>
          </div>
        </Container>
      </section>

      <section className={styles.reports} aria-labelledby="reports-heading">
        <Container className={styles.stack}>
          <h2 id="reports-heading" className={styles.h2}>
            {page.headings.reports}
          </h2>
          <ul className={styles.reportList}>
            {impact.reports.map((r, i) => (
              <li key={i} className={styles.report} data-status={r.status}>
                {r.href ? (
                  <a href={r.href} className={styles.reportTitle}>
                    {r.title}
                  </a>
                ) : (
                  <span className={styles.reportTitle}>{r.title}</span>
                )}
                <span>
                  {r.period}, {r.fileInfo}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand cta={page.cta} />
    </>
  );
}
