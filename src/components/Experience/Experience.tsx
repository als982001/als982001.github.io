import type { IExperience } from "../../types/content";
import styles from "./Experience.module.css";

export function Experience({ experiences }: { experiences: IExperience[] }) {
  return (
    <ul className={styles.list}>
      {experiences.map(({ company, role, period, summary, highlights }) => (
        <li key={`${company}-${period}`} className={styles.item}>
          <div className={styles.header}>
            <h3 className={styles.title}>
              {company} · {role}
            </h3>
            <p className={styles.period}>{period}</p>
          </div>
          <p className={styles.summary}>{summary}</p>

          <ul className={styles.highlights}>
            {highlights.map((highlight) => (
              <li key={highlight} className={styles.highlight}>
                {highlight}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
