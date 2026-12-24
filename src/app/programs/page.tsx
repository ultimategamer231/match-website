import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getPrograms, getProgramsPage } from "@/lib/content";
import { PageBanner } from "@/components/layout/PageBanner";
import { ProgramRow } from "@/components/programs/ProgramRow";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import styles from "./page.module.css";

const page = getProgramsPage();

export const metadata: Metadata = pageMetadata({ title: page.seo.title, description: page.seo.description, path: "/programs" });

export default function ProgramsPage() {
  return (
    <>
      <PageBanner title={page.banner.title} intro={page.banner.intro} crumbs={[{ label: "Home", href: "/" }, { label: "Our Programs" }]} />
      <section className={styles.list} aria-label="The five program areas">
        <Container className={styles.rows}>
          {getPrograms().map((program, i) => (
            <ProgramRow key={program.slug} program={program} flip={i % 2 === 1} moreLabel={page.moreLinkLabel} />
          ))}
        </Container>
      </section>
      <CtaBand cta={page.cta} />
    </>
  );
}
