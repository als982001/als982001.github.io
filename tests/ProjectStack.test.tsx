import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import { ProjectStack } from "../src/components/Projects/ProjectStack";
import { siteContent } from "../src/data/content";

const { projects, projectCardLabels } = siteContent;

const renderStack = () => {
  const { container } = render(
    <ProjectStack projects={projects} labels={projectCardLabels} />,
  );

  const getWrapper = ({ id }: { id: string }) => {
    const wrapper = container.querySelector<HTMLElement>(`[data-id="${id}"]`);

    if (!wrapper) {
      throw new Error(`${id} 카드 래퍼가 없다`);
    }

    return { wrapper };
  };

  const { wrapper: clash } = getWrapper({ id: "clash" });
  const { wrapper: voca } = getWrapper({ id: "voca" });

  return { container, clash, voca };
};

describe("ProjectStack", () => {
  test("처음엔 Code Clash가 앞, Snap Voca가 뒤에 있다", () => {
    const { clash, voca } = renderStack();

    expect(clash).toHaveAttribute("data-pos", "front");
    expect(voca).toHaveAttribute("data-pos", "back");
  });

  test("뒤 카드에 마우스를 올리면 그 카드가 앞으로 온다", () => {
    const { clash, voca } = renderStack();

    fireEvent.mouseEnter(voca);

    expect(voca).toHaveAttribute("data-pos", "front");
    expect(clash).toHaveAttribute("data-pos", "back");
  });

  test("마우스를 떼도 마지막으로 본 카드가 앞에 남는다", () => {
    const { voca } = renderStack();

    fireEvent.mouseEnter(voca);
    fireEvent.mouseLeave(voca);

    expect(voca).toHaveAttribute("data-pos", "front");
  });

  test("키보드 포커스로도 카드가 앞으로 온다", () => {
    const { clash, voca } = renderStack();

    fireEvent.mouseEnter(voca);
    fireEvent.focus(clash);

    expect(clash).toHaveAttribute("data-pos", "front");
    expect(voca).toHaveAttribute("data-pos", "back");
  });

  test("카드 안의 링크에 포커스가 가도 그 카드가 앞으로 온다", () => {
    const { voca } = renderStack();
    const [, vocaDemoLink] = screen.getAllByRole("link", {
      name: "직접 써보기",
    });

    fireEvent.focus(vocaDemoLink);

    expect(voca).toHaveAttribute("data-pos", "front");
  });

  test("카드 래퍼는 Tab으로 갈 수 있다", () => {
    const { clash, voca } = renderStack();

    expect(clash).toHaveAttribute("tabindex", "0");
    expect(voca).toHaveAttribute("tabindex", "0");
  });

  test("어떤 카드에도 aria-hidden이 없다", () => {
    const { container } = renderStack();

    expect(container.querySelector("[aria-hidden]")).toBeNull();
  });

  test("뒤 카드 내용도 문서에 그대로 있다", () => {
    renderStack();

    projects.forEach(({ name, problem }) => {
      expect(
        screen.getByRole("heading", { level: 3, name }),
      ).toBeInTheDocument();
      expect(screen.getByText(problem)).toBeInTheDocument();
    });
  });
});
