import Image from "next/image";
import Link from "next/link";
import { getPrograms, getSiteSettings } from "@/lib/content";
import type { Field } from "@/lib/content/schemas";
import { getImage } from "@/content/images";
import { Placeholder } from "@/components/ui/Placeholder";
import styles from "./SiteFooter.module.css";

function ContactLine({ field }: { field: Field }) {
  return field.status === "approved" ? (
    <p>{field.value}</p>
  ) : (
    <Placeholder variant="onDark">{field.value}</Placeholder>
  );
}

export function SiteFooter() {
  const settings = getSiteSettings();
  const programs = getPrograms();
  const logo = getImage("logo");
  const { contact } = settings;

  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <div className={styles.logoPanel}>
            <Image src={logo.src} alt="Make the Children Happy (MATCH) Inc. logo" sizes="148px" className={styles.logo} />
          </div>
          <p className={styles.motto}>{settings.motto}</p>
        </div>

        <nav aria-labelledby="footer-key-links" className={styles.column}>
          <h2 id="footer-key-links" className={styles.heading}>Key links</h2>
          {settings.footerLinks.map((l) => (
            <Link key={l.href} href={l.href} className={styles.link}>
              {l.label}
            </Link>
          ))}
        </nav>

        <nav aria-labelledby="footer-programs" className={styles.column}>
          <h2 id="footer-programs" className={styles.heading}>Our programs</h2>
          {programs.map((p) => (
            <Link key={p.slug} href={`/programs/${p.slug}`} className={styles.link}>
              {p.title}
            </Link>
          ))}
        </nav>

        <div className={styles.contact}>
          <h2 className={styles.heading}>Contact</h2>
          <p>{settings.country}</p>
          <ContactLine field={contact.address} />
          <ContactLine field={contact.telephone} />
          <ContactLine field={contact.email} />
          <ContactLine field={contact.social} />
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p>{settings.name}</p>
          <div className={styles.policies}>
            {settings.policies.map((p) =>
              p.status === "approved" && p.href ? (
                <Link key={p.label} href={p.href} className={styles.policyLink}>
                  {p.label}
                </Link>
              ) : (
                <span key={p.label} data-status="placeholder">
                  {p.label}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
