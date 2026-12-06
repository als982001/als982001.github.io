import { useFrontCard } from "../../hooks/useFrontCard";
import type { IProject, IProjectCardLabels } from "../../types/content";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectStack.module.css";

export function ProjectStack({
  projects,
  labels,
}: {
  projects: IProject[];
  labels: IProjectCardLabels;
}) {
  const { frontId, bringToFront } = useFrontCard({
    initialId: projects[0]?.id ?? "",
  });

  return (
    <div className={styles.stage}>
      {projects.map((project) => {
        const { id } = project;

        const handleActivate = () => {
          bringToFront({ id });
        };

        // 앞/뒤 순서와 블러는 CSS가 data-pos로 그린다. 위치는 data-id로 고정해서 바꾸지 않는다
        return (
          <div
            key={id}
            className={styles.cardWrapper}
            data-id={id}
            data-pos={frontId === id ? "front" : "back"}
            // 기획서 요구: 키보드 Tab으로 카드 자체에 포커스해 앞으로 가져오고 테두리를 보여준다.
            // 앞/뒤는 시각 효과일 뿐이고 카드 내용과 링크는 그대로 읽히고 조작된다
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
            onMouseEnter={handleActivate}
            onFocus={handleActivate}
          >
            <ProjectCard project={project} labels={labels} />
          </div>
        );
      })}
    </div>
  );
}
