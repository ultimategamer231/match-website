import Image from "next/image";
import type { ImageId } from "@/content/images";
import { getImage } from "@/content/images";
import { SampleLabel } from "./SampleLabel";
import styles from "./ContentImage.module.css";

type Props = {
  id: ImageId;
  sizes: string;
  className?: string;
  imageClassName?: string;
  preload?: boolean;
  /** CSS object-position, e.g. "60% 50%". */
  position?: string;
  /** Which bottom corner carries the "Sample image" label. */
  labelPosition?: "left" | "right";
};

/**
 * Any registry image. Illustrations automatically carry the "Sample image"
 * label, so a sample can never appear without it.
 */
export function ContentImage({ id, sizes, className, imageClassName, preload, position, labelPosition = "left" }: Props) {
  const img = getImage(id);
  return (
    <div className={[styles.frame, className].filter(Boolean).join(" ")} data-image-status={img.status}>
      <Image
        src={img.src}
        alt={img.alt}
        sizes={sizes}
        preload={preload}
        className={[styles.image, imageClassName].filter(Boolean).join(" ")}
        style={position || img.focus ? { objectPosition: position ?? img.focus } : undefined}
      />
      {img.kind === "illustration" && <SampleLabel position={labelPosition} />}
    </div>
  );
}
