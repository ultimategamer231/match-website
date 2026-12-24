"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/content/schemas";
import { galleryCategories } from "@/lib/content/schemas";
import { getImage } from "@/content/images";
import { ALL, filterByCategory, filterStatus } from "@/lib/filter";
import { formatDate } from "@/lib/format";
import { ContentImage } from "@/components/ui/ContentImage";
import { FilterBar } from "@/components/ui/FilterBar";
import { Placeholder } from "@/components/ui/Placeholder";
import { SampleLabel } from "@/components/ui/SampleLabel";
import styles from "./GalleryBrowser.module.css";

function captionText(item: GalleryItem): string {
  const date = item.date ? `, ${formatDate(item.date)}` : "";
  return item.caption.status === "approved" ? `${item.caption.value}${date}` : item.caption.value;
}

/**
 * Filterable gallery. Clicking a photo opens a larger view in a modal dialog:
 * focus stays inside, Escape or Close shuts it, arrow keys move between photos,
 * and focus returns to the photo that opened it.
 */
export function GalleryBrowser({ items, emptyMessage }: { items: GalleryItem[]; emptyMessage: string }) {
  const [category, setCategory] = useState<string>(ALL);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const shown = filterByCategory(items, category);
  const current = openIndex === null ? undefined : shown[openIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current && !dialog.open) dialog.showModal();
    if (!current && dialog.open) dialog.close();
  }, [current]);

  const open = (index: number, button: HTMLButtonElement) => {
    openerRef.current = button;
    setOpenIndex(index);
  };
  const close = () => setOpenIndex(null);
  const step = (delta: number) => setOpenIndex((i) => (i === null ? i : (i + delta + shown.length) % shown.length));

  return (
    <div className={styles.browser}>
      <FilterBar label="Filter by category" options={[ALL, ...galleryCategories]} value={category} onChange={setCategory} />
      <p className="visually-hidden" role="status">
        {filterStatus(shown.length, category, ["photo", "photos"])}
      </p>

      {shown.length === 0 ? (
        <Placeholder variant="inline">{emptyMessage}</Placeholder>
      ) : (
        <ul className={styles.grid}>
          {shown.map((item, i) => (
            <li key={item.id} className={item.wide ? styles.wide : undefined}>
              <figure className={styles.figure}>
                <button type="button" className={styles.open} onClick={(e) => open(i, e.currentTarget)} aria-haspopup="dialog">
                  <ContentImage
                    id={item.image}
                    position={item.focus}
                    labelPosition={item.image === "sample-vegetable-garden" ? "right" : "left"}
                    sizes={item.wide ? "(max-width: 820px) 100vw, 860px" : "(max-width: 820px) 100vw, 420px"}
                    className={styles.image}
                  />
                  <span className="visually-hidden">, open larger view</span>
                </button>
                <figcaption className={styles.caption}>
                  <strong className={styles.category}>{item.category}</strong>
                  <br />
                  {captionText(item)}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="gallery-dialog-title"
        onClose={() => {
          close();
          openerRef.current?.focus();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // click on the dark backdrop
        }}
      >
        {current && openIndex !== null && (
          <div className={styles.dialogInner}>
            <div className={styles.dialogBar}>
              <h2 id="gallery-dialog-title" className={styles.dialogTitle}>
                {current.category}
                <span className={styles.counter}>
                  {" "}
                  ({openIndex + 1} of {shown.length})
                </span>
              </h2>
              <button type="button" className={styles.close} onClick={close} autoFocus>
                Close
              </button>
            </div>
            <div className={styles.dialogFrame}>
              <Image src={getImage(current.image).src} alt={getImage(current.image).alt} sizes="90vw" className={styles.dialogImage} />
              {getImage(current.image).kind === "illustration" && <SampleLabel />}
            </div>
            <div className={styles.dialogFoot}>
              <p>{captionText(current)}</p>
              {shown.length > 1 && (
                <div className={styles.steps}>
                  <button type="button" className={styles.step} onClick={() => step(-1)}>
                    <span aria-hidden="true">←</span> Previous
                  </button>
                  <button type="button" className={styles.step} onClick={() => step(1)}>
                    Next <span aria-hidden="true">→</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
