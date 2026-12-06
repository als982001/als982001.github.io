import type { ReactNode } from "react";

import type { SectionId } from "../../constants/sectionIds";
import styles from "./Section.module.css";

export function Section({
  id,
  label,
  children,
}: {
  id: SectionId;
  label: string;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.label}>
        {label}
      </h2>
      {children}
    </section>
  );
}
