import type { IProject, IProjectCardLabels } from "../../types/content";
import { getExternalLinkProps } from "../../utils/link";
import styles from "./ProjectCard.module.css";

// 데모와 GitHub는 항상 새 탭으로 연다
const { linkProps: externalLinkProps } = getExternalLinkProps({
  isExternal: true,
});

export function ProjectCard({
  project,
  labels,
}: {
  project: IProject;
  labels: IProjectCardLabels;
}) {
  const {
    id,
    name,
    period,
    problem,
    built,
    learned,
    stack,
    imageSrc,
    imageAlt,
    demoUrl,
    githubUrl,
  } = project;

  const headingId = `project-${id}-name`;

  const rows = [
    { label: labels.problem, text: problem },
    { label: labels.built, text: built },
    { label: labels.learned, text: learned },
  ];

  return (
    <article className={styles.card} aria-labelledby={headingId}>
      {imageSrc ? (
        <img
          className={styles.image}
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div
          className={styles.placeholder}
          data-testid="project-image-placeholder"
        >
          {labels.imagePlaceholder}
        </div>
      )}

      <div className={styles.titleRow}>
        <h3 id={headingId} className={styles.name}>
          {name}
        </h3>
        <p className={styles.period}>{period}</p>
      </div>

      <dl className={styles.rows}>
        {rows.map(({ label, text }) => (
          <div key={label} className={styles.row}>
            <dt className={styles.rowLabel}>{label}</dt>
            <dd className={styles.rowText}>{text}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.footer}>
        <p className={styles.stack}>{stack.join(" · ")}</p>

        <div className={styles.links}>
          <a className={styles.link} href={demoUrl} {...externalLinkProps}>
            {labels.demo}
          </a>
          <a className={styles.link} href={githubUrl} {...externalLinkProps}>
            {labels.github}
          </a>
        </div>
      </div>
    </article>
  );
}
