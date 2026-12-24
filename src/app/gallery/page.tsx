import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getGalleryItems, getGalleryPage } from "@/lib/content";
import { PageBanner } from "@/components/layout/PageBanner";
import { GalleryBrowser } from "@/components/gallery/GalleryBrowser";
import { Container } from "@/components/ui/Container";
import styles from "../listing.module.css";

const page = getGalleryPage();

export const metadata: Metadata = pageMetadata({ title: page.seo.title, description: page.seo.description, path: "/gallery" });

export default function GalleryPage() {
  return (
    <>
      <PageBanner title={page.banner.title} intro={page.banner.intro} crumbs={[{ label: "Home", href: "/" }, { label: page.banner.title }]} />
      <section className={styles.listing} aria-label="Photos">
        <Container>
          <GalleryBrowser items={getGalleryItems()} emptyMessage={page.emptyMessage} />
        </Container>
      </section>
    </>
  );
}
