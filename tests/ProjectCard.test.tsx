import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import { ProjectCard } from "../src/components/Projects/ProjectCard";
import { siteContent } from "../src/data/content";

const { projects, projectCardLabels: labels } = siteContent;
const [project] = projects;

describe("ProjectCard", () => {
  test("프로젝트 이름이 h3으로 보인다", () => {
    render(<ProjectCard project={project} labels={labels} />);

    expect(
      screen.getByRole("heading", { level: 3, name: project.name }),
    ).toBeInTheDocument();
  });

  test("문제, 만든 것, 배운 것 라벨과 문구가 보인다", () => {
    render(<ProjectCard project={project} labels={labels} />);

    ["문제", "만든 것", "배운 것"].forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });

    [project.problem, project.built, project.learned].forEach((text) => {
      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });

  test("직접 써보기와 GitHub 링크가 새 탭으로 열린다", () => {
    render(<ProjectCard project={project} labels={labels} />);

    const demoLink = screen.getByRole("link", { name: "직접 써보기" });
    const githubLink = screen.getByRole("link", { name: "GitHub" });

    expect(demoLink).toHaveAttribute("href", project.demoUrl);
    expect(githubLink).toHaveAttribute("href", project.githubUrl);

    [demoLink, githubLink].forEach((link) => {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  test("스크린샷이 없으면 이미지 대신 회색 자리 표시가 나온다", () => {
    render(
      <ProjectCard project={{ ...project, imageSrc: null }} labels={labels} />,
    );

    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByTestId("project-image-placeholder")).toBeInTheDocument();
  });

  test("스크린샷이 있으면 imageAlt를 alt로 쓴다", () => {
    render(<ProjectCard project={project} labels={labels} />);

    const image = screen.getByRole("img", { name: project.imageAlt });

    expect(image).toHaveAttribute("src", project.imageSrc);
  });
});
