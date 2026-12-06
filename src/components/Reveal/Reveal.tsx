import type { ReactNode } from "react";

import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import styles from "./Reveal.module.css";

export function Reveal({ children }: { children: ReactNode }) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <div ref={ref} className={styles.reveal} data-visible={isVisible}>
      {children}
    </div>
  );
}
