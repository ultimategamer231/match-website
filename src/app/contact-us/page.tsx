import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getContactPage, getSiteSettings } from "@/lib/content";
import type { Field } from "@/lib/content/schemas";
import { PageBanner } from "@/components/layout/PageBanner";
import { FormPanel } from "@/components/forms/FormPanel";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { Placeholder } from "@/components/ui/Placeholder";
import { SampleLabel } from "@/components/ui/SampleLabel";
import styles from "./page.module.css";

const page = getContactPage();

export const metadata: Metadata = pageMetadata({ title: page.seo.title, description: page.seo.description, path: "/contact-us" });

const LONG_PLACEHOLDERS: Record<string, string> = {
  address: "[Official address, Liberia]",
  telephone: "[Official telephone number]",
  email: "[Official email address]",
  social: "[Official profile links]",
};

function ContactValue({ name, field }: { name: string; field: Field }) {
  if (field.status !== "approved") return <Placeholder variant="inline">{LONG_PLACEHOLDERS[name] ?? field.value}</Placeholder>;
  if (name === "email") return <a href={`mailto:${field.value}`}>{field.value}</a>;
  if (name === "telephone") return <a href={`tel:${field.value.replace(/[^+\d]/g, "")}`}>{field.value}</a>;
  return <p>{field.value}</p>;
}

export default function ContactPage() {
  const { contact } = getSiteSettings();
  const { banner, privacyNotice, reach } = page;
  const entries = [
    ["address", contact.address],
    ["telephone", contact.telephone],
    ["email", contact.email],
    ["social", contact.social],
  ] as const;

  return (
    <>
      <PageBanner title={banner.title} intro={banner.intro} crumbs={[{ label: "Home", href: "/" }, { label: banner.title }]} />
      <section className={styles.section} aria-label="Contact form and details">
        <Container className={styles.grid}>
          <FormPanel
            formId="contact"
            notice={
              <p className={styles.notice}>
                <strong>{privacyNotice.heading}</strong> {privacyNotice.text}
              </p>
            }
          />
          <div className={styles.reach}>
            <h2 className={styles.h2}>{reach.heading}</h2>
            <dl className={styles.list}>
              {entries.map(([name, field]) => (
                <div key={name} className={styles.item}>
                  <dt className={styles.term}>{reach.labels[name]}</dt>
                  <dd>
                    <ContactValue name={name} field={field} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className={styles.mapWrap}>
              <ContentImage id={reach.map} sizes="(max-width: 820px) 100vw, 620px" className={styles.map} />
              <SampleLabel>{reach.mapLabel}</SampleLabel>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
