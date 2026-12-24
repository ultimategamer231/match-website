import type { StaticImageData } from "next/image";
import communitySnackSharing from "@/assets/photos/community-snack-sharing.jpg";
import independenceDayProgram from "@/assets/photos/independence-day-program.jpg";
import healthSuppliesGroup from "@/assets/photos/health-supplies-group.jpg";
import healthSuppliesGroupClose from "@/assets/photos/health-supplies-group-close.jpg";
import healthSuppliesTable from "@/assets/photos/health-supplies-table.jpg";
import villageMeetingMegaphone from "@/assets/photos/village-meeting-megaphone.jpg";
import villageMeetingMegaphoneClose from "@/assets/photos/village-meeting-megaphone-close.jpg";
import twoWomenVillage from "@/assets/photos/two-women-village.jpg";
import archiveGroupPhoto from "@/assets/photos/archive-group-photo.jpg";
import sampleAnnouncement from "@/assets/illustrations/sample-announcement.webp";
import sampleClassroom from "@/assets/illustrations/sample-classroom.webp";
import sampleDrawingTogether from "@/assets/illustrations/sample-drawing-together.webp";
import sampleGroupCircle from "@/assets/illustrations/sample-group-circle.webp";
import sampleHandWashing from "@/assets/illustrations/sample-hand-washing.webp";
import sampleOneToOneTalk from "@/assets/illustrations/sample-one-to-one-talk.webp";
import samplePartners from "@/assets/illustrations/sample-partners.webp";
import samplePlay from "@/assets/illustrations/sample-play.webp";
import sampleReadingUnderTree from "@/assets/illustrations/sample-reading-under-tree.webp";
import sampleSewing from "@/assets/illustrations/sample-sewing.webp";
import sampleVegetableGarden from "@/assets/illustrations/sample-vegetable-garden.webp";
import sampleWorkshop from "@/assets/illustrations/sample-workshop.webp";
import headshotOutline1 from "@/assets/illustrations/headshot-outline-1.webp";
import headshotOutline2 from "@/assets/illustrations/headshot-outline-2.webp";
import headshotOutline3 from "@/assets/illustrations/headshot-outline-3.webp";
import headshotOutline4 from "@/assets/illustrations/headshot-outline-4.webp";
import mapLiberia from "@/assets/illustrations/map-liberia.webp";
import mapLiberiaWide from "@/assets/illustrations/map-liberia-wide.webp";
import logo from "@/assets/logo/match-logo-transparent.webp";

/**
 * Every image the site uses. Content files refer to images by these IDs.
 *
 * kind:   photo (real MATCH photo, consent confirmed: docs/DECISIONS.md R4-25),
 *         illustration (sample drawing: always shows the "Sample image" label),
 *         outline (headshot placeholder), map, logo.
 * status: approved | placeholder | sample. `npm run check:launch` lists anything not approved.
 * focus:  default crop point, taken from the mock-up.
 * alt:    "" only for images that are decorative or explained by visible text.
 *
 * Rules: never alter people in photos; never present an illustration as real MATCH work.
 */
export type ImageKind = "photo" | "illustration" | "outline" | "map" | "logo";
export type ImageEntry = {
  src: StaticImageData;
  alt: string;
  kind: ImageKind;
  status: "approved" | "placeholder" | "sample";
  /** Default crop point (CSS object-position) when the image is cropped. */
  focus?: string;
};

export const images = {
  "community-snack-sharing": { focus: "50% 40%", src: communitySnackSharing, alt: "A smiling woman hands out bags of snacks to a large group of children outdoors", kind: "photo", status: "approved" },
  "independence-day-program": { focus: "50% 14%", src: independenceDayProgram, alt: "A woman with a microphone speaks to seated children and parents at an Independence Day program", kind: "photo", status: "approved" },
  "health-supplies-group": { focus: "60% 50%", src: healthSuppliesGroup, alt: "Adults and children standing around a table of health supplies in a village", kind: "photo", status: "approved" },
  "health-supplies-group-close": { src: healthSuppliesGroupClose, alt: "A woman in a yellow vest with community members beside a table of health supplies", kind: "photo", status: "approved" },
  "health-supplies-table": { focus: "60% 50%", src: healthSuppliesTable, alt: "Boxes, tubes and bottles of health supplies on a blue wooden table", kind: "photo", status: "approved" },
  "village-meeting-megaphone": { focus: "50% 20%", src: villageMeetingMegaphone, alt: "A woman with a megaphone speaks to women seated along both sides of a village path", kind: "photo", status: "approved" },
  "village-meeting-megaphone-close": { focus: "50% 30%", src: villageMeetingMegaphoneClose, alt: "A woman with a megaphone speaks to women seated along a village path", kind: "photo", status: "approved" },
  "two-women-village": { focus: "50% 25%", src: twoWomenVillage, alt: "Two women stand side by side in a village, with a child nearby", kind: "photo", status: "approved" },
  "archive-group-photo": { focus: "50% 28%", src: archiveGroupPhoto, alt: "An older printed photo of women and children standing together outdoors", kind: "photo", status: "approved" },
  "sample-announcement": { src: sampleAnnouncement, alt: "Sample illustration: a community worker speaking through a megaphone", kind: "illustration", status: "sample" },
  "sample-classroom": { src: sampleClassroom, alt: "Sample illustration: a teacher and three pupils in a classroom", kind: "illustration", status: "sample" },
  "sample-drawing-together": { src: sampleDrawingTogether, alt: "Sample illustration: children drawing at a table with a caring adult", kind: "illustration", status: "sample" },
  "sample-group-circle": { src: sampleGroupCircle, alt: "Sample illustration: a small group sitting and talking in a circle", kind: "illustration", status: "sample" },
  "sample-hand-washing": { src: sampleHandWashing, alt: "Sample illustration: two children washing their hands at a water bucket", kind: "illustration", status: "sample" },
  "sample-one-to-one-talk": { src: sampleOneToOneTalk, alt: "Sample illustration: two people talking on chairs outdoors", kind: "illustration", status: "sample" },
  "sample-partners": { src: samplePartners, alt: "Sample illustration: two people shaking hands", kind: "illustration", status: "sample" },
  "sample-play": { src: samplePlay, alt: "Sample illustration: children playing with a ball beside an adult", kind: "illustration", status: "sample" },
  "sample-reading-under-tree": { src: sampleReadingUnderTree, alt: "Sample illustration: an adult reading to children under a tree", kind: "illustration", status: "sample" },
  "sample-sewing": { src: sampleSewing, alt: "Sample illustration: two women sewing with a sewing machine", kind: "illustration", status: "sample" },
  "sample-vegetable-garden": { src: sampleVegetableGarden, alt: "Sample illustration: a woman and a man tending a vegetable garden", kind: "illustration", status: "sample" },
  "sample-workshop": { src: sampleWorkshop, alt: "Sample illustration: a trainer speaking to a seated group beside a flip chart", kind: "illustration", status: "sample" },
  "headshot-outline-1": { src: headshotOutline1, alt: "", kind: "outline", status: "placeholder" },
  "headshot-outline-2": { src: headshotOutline2, alt: "", kind: "outline", status: "placeholder" },
  "headshot-outline-3": { src: headshotOutline3, alt: "", kind: "outline", status: "placeholder" },
  "headshot-outline-4": { src: headshotOutline4, alt: "", kind: "outline", status: "placeholder" },
  "map-liberia": { src: mapLiberia, alt: "Map of Liberia", kind: "map", status: "approved" },
  "map-liberia-wide": { src: mapLiberiaWide, alt: "Map of Liberia", kind: "map", status: "approved" },
  "logo": { src: logo, alt: "Make the Children Happy (MATCH) Inc. logo: five smiling children in front of a map of Liberia", kind: "logo", status: "approved" },
} as const satisfies Record<string, ImageEntry>;

export type ImageId = keyof typeof images;
export const imageIds = Object.keys(images) as [ImageId, ...ImageId[]];

export function getImage(id: ImageId): ImageEntry {
  return images[id];
}
