import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getAboutPage, getSiteSettings, getTeam } from "@/lib/content";
import type { Field } from "@/lib/content/schemas";
import { PageBanner } from "@/components/layout/PageBanner";
import { TeamGrid } from "@/components/about/TeamGrid";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { CtaBand } from "@/components/ui/CtaBand";
import { Placeholder } from "@/components/ui/Placeholder";
import styles from "./page.module.css";

const page = getAboutPage();

export const metadata: Metadata = pageMetadata({ title: page.seo.title, description: page.seo.description, path: "/about-us" });

function FieldText({ field, className }: { field: Field; className?: string }) {
  return field.status === "approved" ? <p className={className}>{field.value}</p> : <Placeholder className={className}>{field.value}</Placeholder>;
}

export default function AboutPage() {
  const { mission, vision, goal } = getSiteSettings();
  const { banner, story, values, team } = page;

  return (
    <>
      <PageBanner
        title={banner.title}
        intro={banner.intro}
        image={banner.image}
        imageFocus={banner.imageFocus}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className={styles.statements} aria-label="Mission, vision and goal">
        <Container className={styles.statementGrid}>
          <div className={`${styles.statement} ${styles.mission}`}>
            <h2 className={styles.statementHeading}>Our mission</h2>
            <p className={styles.missionText}>{mission.text}</p>
          </div>
          <div className={`${styles.statement} ${styles.vision}`}>
            <h2 className={styles.statementHeading}>Our vision</h2>
            <p>{vision.text}</p>
          </div>
          <div className={`${styles.statement} ${styles.goal}`}>
            <h2 className={styles.statementHeading}>Our goal</h2>
            <p>{goal.text}</p>
          </div>
        </Container>
      </section>

      <section className={styles.story} aria-labelledby="story-heading">
        <Container className={styles.storyGrid}>
          <ContentImage id={story.image} sizes="(max-width: 820px) 100vw, 620px" className={styles.storyImage} />
          <div className={styles.storyText}>
            <h2 id="story-heading" className={styles.h2}>
              {story.heading}
            </h2>
            {story.paragraphs.map((p) => (
              <p key={p} className={styles.lead}>
                {p}
              </p>
            ))}
            <FieldText field={story.history} />
            <FieldText field={story.registration} />
          </div>
        </Container>
      </section>

      <section className={styles.values} aria-labelledby="values-heading">
        <Container className={styles.valuesGrid}>
          <h2 id="values-heading" className={styles.h2}>
            {values.heading}
          </h2>
          <FieldText field={values.content} className={styles.valuesContent} />
        </Container>
      </section>

      <section className={styles.team} aria-labelledby="team-heading">
        <Container className={styles.teamStack}>
          <h2 id="team-heading" className={styles.h2}>
            {team.heading}
          </h2>
          <TeamGrid members={getTeam()} />
        </Container>
      </section>

      <CtaBand cta={page.cta} />
    </>
  );
}
