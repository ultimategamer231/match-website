import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getHomePage, getLatestNews, getPrograms, getSiteSettings } from "@/lib/content";
import { Hero } from "@/components/home/Hero";
import { Welcome } from "@/components/home/Welcome";
import { ProgramCards } from "@/components/home/ProgramCards";
import { NewsCard } from "@/components/news/NewsCard";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./page.module.css";

const home = getHomePage();

export const metadata: Metadata = pageMetadata({
  title: `${getSiteSettings().shortName} | ${home.seo.title}`,
  description: home.seo.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const settings = getSiteSettings();
  const news = getLatestNews(3);

  return (
    <>
      <Hero hero={home.hero} />
      <Welcome welcome={home.welcome} mission={settings.mission} />

      <section className={styles.programs} aria-labelledby="programs-heading">
        <Container className={styles.stack}>
          <SectionHeader id="programs-heading" title={home.programs.heading} link={home.programs.link} tone="navy" />
          <ProgramCards programs={getPrograms()} />
        </Container>
      </section>

      <section className={styles.news} aria-labelledby="news-heading">
        <Container className={styles.stack}>
          <SectionHeader id="news-heading" title={home.news.heading} link={home.news.link} />
          <div className={styles.newsGrid}>
            {news.map((post) => (
              <NewsCard key={post.id} post={post} readMoreHref="/news" />
            ))}
          </div>
        </Container>
      </section>

      <CtaBand cta={home.cta} variant="home" />
    </>
  );
}
