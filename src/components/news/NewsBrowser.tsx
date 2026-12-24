"use client";

import { useState } from "react";
import type { NewsPost } from "@/lib/content/schemas";
import { newsCategories } from "@/lib/content/schemas";
import { ALL, filterByCategory, filterStatus } from "@/lib/filter";
import { FilterBar } from "@/components/ui/FilterBar";
import { Placeholder } from "@/components/ui/Placeholder";
import { NewsCard } from "./NewsCard";
import styles from "./NewsBrowser.module.css";

/**
 * News list with category filter. The first story shown is displayed larger.
 * Without JavaScript every story is listed.
 */
export function NewsBrowser({ posts, emptyMessage }: { posts: NewsPost[]; emptyMessage: string }) {
  const [category, setCategory] = useState<string>(ALL);
  const shown = filterByCategory(posts, category);
  const [first, ...rest] = shown;

  return (
    <div className={styles.browser}>
      <FilterBar label="Filter by category" options={[ALL, ...newsCategories]} value={category} onChange={setCategory} />
      <p className="visually-hidden" role="status">
        {filterStatus(shown.length, category, ["story", "stories"])}
      </p>
      {first ? (
        <div className={styles.grid}>
          <NewsCard post={first} headingLevel="h2" featured />
          {rest.map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <Placeholder variant="inline">{emptyMessage}</Placeholder>
      )}
    </div>
  );
}
