import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { getNewsByCategory, getProgram, getProgramPage, getPrograms } from "@/lib/content";
import { PageBanner } from "@/components/layout/PageBanner";
import { FocusList } from "@/components/programs/FocusList";
import { ProgramNav } from "@/components/programs/ProgramNav";
import { NewsCard, type NewsCardPost } from "@/components/news/NewsCard";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { CtaBand } from "@/components/ui/CtaBand";
import { Placeholder } from "@/components/ui/Placeholder";
import { ProgramIcon } from "@/components/ui/ProgramIcon";
import styles from "./page.module.css";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPrograms().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const program = getProgram((await params).slug);
  return program ? pageMetadata({ title: program.title, description: program.seoDescription, path: `/programs/${program.slug}` }) : {};
}

export default async function ProgramPage({ params }: Params) {
  const program = getProgram((await params).slug);
  if (!program) notFound();
  const text = getProgramPage();

  // Real posts in this program's news category first; marked placeholders fill the rest.
  const posts: NewsCardPost[] = getNewsByCategory(program.newsCategory, 3);
  const related: NewsCardPost[] = [
    ...posts,
    ...program.relatedImages.slice(posts.length).map((image, i) => ({
      id: `${program.slug}-related-${i}`,
      title: "[Headline of a related post]",
      excerpt: "[Short excerpt from the post, two lines at most.]",
      category: "[Category]",
      date: null,
      image,
      status: "placeholder" as const,
    })),
  ].slice(0, 3);

  return (
    <>
      <PageBanner
        title={program.title}
        intro={program.summary}
        image={program.bannerImage}
        icon={<ProgramIcon icon={program.icon} size={84} />}
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Programs", href: "/programs" }, { label: program.title }]}
      />

      <section className={styles.main}>
        <Container className={styles.layout}>
          <div className={styles.content}>
            <div className={styles.block}>
              <h2 className={styles.h2}>{text.whyHeading}</h2>
              <p className={styles.why}>{program.why}</p>
            </div>
            <div className={styles.block}>
              <h2 className={styles.h2}>{text.focusHeading}</h2>
              <FocusList items={program.focus} variant="tiles" />
            </div>
            <div className={styles.block}>
              <h2 className={styles.h2}>{text.activitiesHeading}</h2>
              {program.activities.status === "approved" ? <p>{program.activities.value}</p> : <Placeholder>{program.activities.value}</Placeholder>}
              {program.activityImages.length > 0 && (
                <div className={styles.activityGrid}>
                  {program.activityImages.map((id) => (
                    <ContentImage key={id} id={id} sizes="(max-width: 820px) 100vw, 380px" className={styles.activityImage} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <aside className={styles.aside} aria-label="Programs and safeguarding">
            <ProgramNav programs={getPrograms()} current={program.slug} heading={text.navHeading} />
            {program.showSafeguardingNote && (
              <div className={styles.safeguarding}>
                <h2 className={styles.safeguardingHeading}>{text.safeguarding.heading}</h2>
                <p>{text.safeguarding.text}</p>
              </div>
            )}
          </aside>
        </Container>
      </section>

      <section className={styles.related} aria-labelledby="related-heading">
        <Container className={styles.relatedStack}>
          <h2 id="related-heading" className={styles.h2}>
            {text.relatedHeading}
          </h2>
          <div className={styles.relatedGrid}>
            {related.map((post) => (
              <NewsCard key={post.id} post={post} readMoreHref="/news" />
            ))}
          </div>
        </Container>
      </section>

      <CtaBand cta={text.cta} />
    </>
  );
}
