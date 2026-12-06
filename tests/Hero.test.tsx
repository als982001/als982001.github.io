import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import { Hero } from "../src/components/Hero/Hero";
import { siteContent } from "../src/data/content";

const { profile } = siteContent;

describe("Hero", () => {
  test("헤드라인이 h1으로 보인다", () => {
    render(<Hero profile={profile} />);

    expect(
      screen.getByRole("heading", { level: 1, name: profile.headline }),
    ).toBeInTheDocument();
  });

  test.each([
    ["GitHub", "https://github.com/als982001"],
    ["LinkedIn", "https://www.linkedin.com/in/jaeminju"],
    ["velog", "https://velog.io/@jaeminals/posts"],
  ])("%s 링크는 새 탭으로 열린다", (name, href) => {
    render(<Hero profile={profile} />);

    const link = screen.getByRole("link", { name });

    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  test("이메일 링크는 mailto이고 새 탭 속성이 없다", () => {
    render(<Hero profile={profile} />);

    const link = screen.getByRole("link", { name: "이메일" });

    expect(link).toHaveAttribute("href", "mailto:alsals982001@gmail.com");
    expect(link).not.toHaveAttribute("target");
  });

  test("PDF 문서가 없으면 PDF 버튼을 그리지 않는다", () => {
    render(<Hero profile={{ ...profile, documents: [] }} />);

    expect(screen.queryAllByRole("link", { name: /PDF/ })).toHaveLength(0);
  });

  test("PDF 문서 두 개가 순서대로 새 탭 링크로 보인다", () => {
    render(<Hero profile={profile} />);

    const links = screen.getAllByRole("link", { name: /PDF/ });

    expect(links.map((link) => link.textContent)).toEqual([
      "이력서 PDF",
      "포트폴리오 PDF",
    ]);
    expect(links[0]).toHaveAttribute("href", "/resume.pdf");
    expect(links[1]).toHaveAttribute("href", "/portfolio.pdf");

    links.forEach((link) => {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });
});
