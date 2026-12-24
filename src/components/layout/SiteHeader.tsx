import Image from "next/image";
import Link from "next/link";
import { getSiteSettings } from "@/lib/content";
import { getImage } from "@/content/images";
import { MainNav } from "./MainNav";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const settings = getSiteSettings();
  const logo = getImage("logo");
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          {/* The visible name labels the link (WCAG 2.5.3), so the logo itself is decorative here. */}
          <Image src={logo.src} alt="" width={78} height={88} className={styles.logo} loading="eager" />
          <span className={styles.wordmark}>
            <span className={styles.short}>{settings.shortName}</span>
            <span className={styles.tagline}>{settings.tagline}</span>
          </span>
          <span className="visually-hidden">, home page</span>
        </Link>
        <MainNav items={settings.mainNav} />
      </div>
    </header>
  );
}
