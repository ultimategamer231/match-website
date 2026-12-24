import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getNewsPage, getNewsPosts } from "@/lib/content";
import { PageBanner } from "@/components/layout/PageBanner";
import { NewsBrowser } from "@/components/news/NewsBrowser";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import styles from "../listing.module.css";

const page = getNewsPage();

export const metadata: Metadata = pageMetadata({ title: page.seo.title, description: page.seo.description, path: "/news" });

export default function NewsPage() {
  return (
    <>
      <PageBanner title={page.banner.title} intro={page.banner.intro} crumbs={[{ label: "Home", href: "/" }, { label: page.banner.title }]} />
      <section className={styles.listing} aria-label="Stories">
        <Container>
          <NewsBrowser posts={getNewsPosts()} emptyMessage={page.emptyMessage} />
        </Container>
      </section>
      <CtaBand cta={page.cta} />
    </>
  );
}
