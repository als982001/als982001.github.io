import { SECTION_IDS } from "../../constants/sectionIds";
import type { IProfile } from "../../types/content";
import { getExternalLinkProps } from "../../utils/link";
import styles from "./Hero.module.css";

// PDF는 항상 새 탭으로 연다
const { linkProps: documentLinkProps } = getExternalLinkProps({
  isExternal: true,
});

export function Hero({ profile }: { profile: IProfile }) {
  const { role, headline, intro, skills, links, documents } = profile;

  return (
    <section id={SECTION_IDS.about} className={styles.hero}>
      <p className={styles.role}>{role}</p>
      <h1 className={styles.headline}>{headline}</h1>
      <p className={styles.intro}>{intro}</p>

      <div className={styles.actions}>
        <ul className={styles.links}>
          {links.map(({ label, href, isExternal }) => {
            const { linkProps } = getExternalLinkProps({ isExternal });

            return (
              <li key={href}>
                <a className={styles.linkButton} href={href} {...linkProps}>
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        {documents.length > 0 && (
          <ul className={styles.documents}>
            {documents.map(({ label, href }) => (
              <li key={href}>
                <a
                  className={styles.documentButton}
                  href={href}
                  {...documentLinkProps}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ul className={styles.skills} aria-label="주요 기술">
        {skills.map((skill) => (
          <li key={skill} className={styles.skill}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
