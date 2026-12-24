import Image from "next/image";
import health from "@/assets/icons/program-health-hygiene.svg";
import education from "@/assets/icons/program-education-awareness.svg";
import trauma from "@/assets/icons/program-trauma-healing.svg";
import psychosocial from "@/assets/icons/program-psychosocial-counseling.svg";
import livelihood from "@/assets/icons/program-livelihood-skills.svg";
import type { Program } from "@/lib/content";

const icons = {
  "health-hygiene": health,
  "education-awareness": education,
  "trauma-healing": trauma,
  "psychosocial-counseling": psychosocial,
  "livelihood-skills": livelihood,
} as const;

/** The five program icons. Colours come from the logo; use them only for icons. Decorative. */
export function ProgramIcon({ icon, size = 88, className }: { icon: Program["icon"]; size?: number; className?: string }) {
  return <Image src={icons[icon]} alt="" width={size} height={size} unoptimized className={className} />;
}
