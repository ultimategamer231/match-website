import Link from "next/link";
import type { NewsPost } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { ContentImage } from "@/components/ui/ContentImage";
import styles from "./NewsCard.module.css";

/** A post, or a placeholder card shaped like one (category may be "[Category]"). */
export type NewsCardPost = Omit<NewsPost, "category"> & { category: string };

type Props = {
  post: NewsCardPost;
  headingLevel?: "h2" | "h3";
  /** Where "Read more" goes. Omit for no link (no article pages yet: R3-20). */
  readMoreHref?: string;
  featured?: boolean;
  imagePosition?: string;
};

export function NewsCard({ post, headingLevel: H = "h3", readMoreHref, featured, imagePosition }: Props) {
  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <ContentImage
        id={post.image}
        sizes={featured ? "(max-width: 820px) 100vw, 640px" : "(max-width: 820px) 100vw, 420px"}
        className={`${styles.image} ${featured ? styles.featuredImage : ""}`}
        position={imagePosition}
      />
      <div className={styles.body}>
        <p className={styles.meta}>
          {post.category}, {post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : "[date]"}
        </p>
        <H className={styles.title}>{post.title}</H>
        <p>{post.excerpt}</p>
        {readMoreHref && (
          <Link href={readMoreHref} className={styles.more}>
            Read more<span className="visually-hidden">: {post.title}</span>
          </Link>
        )}
      </div>
    </article>
  );
}
