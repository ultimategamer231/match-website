import type { ReactNode } from "react";
import type { ImageId } from "@/content/images";
import { ContentImage } from "@/components/ui/ContentImage";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import styles from "./PageBanner.module.css";

type Props = {
  title: string;
  intro: string;
  crumbs: Crumb[];
  image?: ImageId;
  imageFocus?: string;
  /** Shown above the title (program icon). */
  icon?: ReactNode;
};

/** Blue page banner with breadcrumbs, the page's H1 and an optional arch photo. */
export function PageBanner({ title, intro, crumbs, image, imageFocus, icon }: Props) {
  return (
    <section className={`${styles.banner} ${image ? styles.withImage : ""}`} aria-labelledby="page-title">
      <Container className={styles.inner}>
        <div className={styles.text}>
          <Breadcrumbs items={crumbs} />
          {icon}
          <h1 id="page-title" className={styles.title}>
            {title}
          </h1>
          <p className={styles.intro}>{intro}</p>
        </div>
        {image && <ContentImage id={image} position={imageFocus} sizes="(max-width: 820px) 100vw, 460px" className={styles.arch} preload />}
      </Container>
    </section>
  );
}
