import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getGetInvolvedPage, getPrograms } from "@/lib/content";
import { PageBanner } from "@/components/layout/PageBanner";
import { FormPanel } from "@/components/forms/FormPanel";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { ProgramIcon } from "@/components/ui/ProgramIcon";
import styles from "./page.module.css";

const page = getGetInvolvedPage();

export const metadata: Metadata = pageMetadata({ title: page.seo.title, description: page.seo.description, path: "/get-involved" });

export default function GetInvolvedPage() {
  const { banner, volunteer, partner, support } = page;
  return (
    <>
      <PageBanner
        title={banner.title}
        intro={banner.intro}
        image={banner.image}
        imageFocus={banner.imageFocus}
        crumbs={[{ label: "Home", href: "/" }, { label: banner.title }]}
      />

      <section id="volunteer" className={`${styles.section} ${styles.volunteer}`} aria-labelledby="volunteer-heading">
        <Container className={styles.grid}>
          <div className={styles.intro}>
            <h2 id="volunteer-heading" className={styles.h2}>
              {volunteer.heading}
            </h2>
            <p className={styles.lead}>{volunteer.lead}</p>
            <p>{volunteer.text}</p>
            <ul className={styles.areas}>
              {getPrograms().map((p) => (
                <li key={p.slug}>
                  <ProgramIcon icon={p.icon} size={52} />
                  <span>{p.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <FormPanel formId="volunteer" />
        </Container>
      </section>

      <section id="partner" className={`${styles.section} ${styles.partner}`} aria-labelledby="partner-heading">
        <Container className={styles.grid}>
          <div className={styles.intro}>
            <h2 id="partner-heading" className={styles.h2}>
              {partner.heading}
            </h2>
            <p className={styles.lead}>{partner.lead}</p>
            <ContentImage id={partner.image} sizes="(max-width: 820px) 100vw, 620px" className={styles.partnerImage} />
          </div>
          <FormPanel formId="partner" />
        </Container>
      </section>

      <section id="support" className={styles.support} aria-labelledby="support-heading">
        <Container className={styles.supportStack}>
          <div className={styles.supportIntro}>
            <h2 id="support-heading" className={`${styles.h2} ${styles.navy}`}>
              {support.heading}
            </h2>
            <p className={styles.supportLead}>{support.lead}</p>
          </div>
          <div className={styles.ways}>
            {support.ways.map((w) => (
              <div key={w.title} className={styles.way}>
                <h3 className={styles.wayTitle}>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
          <div>
            <ButtonLink href={support.link.href} variant="navy" size="large">
              {support.link.label}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
