import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import App from "../src/App";
import { SECTION_IDS } from "../src/constants/sectionIds";
import { siteContent } from "../src/data/content";
import { findPhoneNumbers } from "../src/utils/privacy";

const getSection = ({ id }: { id: string }) => {
  const section = document.getElementById(id);

  if (!section) {
    throw new Error(`#${id} 섹션이 없다`);
  }

  return { section };
};

describe("App", () => {
  test("페이지에 이름이 보인다", () => {
    render(<App />);

    expect(screen.getAllByText("주재민").length).toBeGreaterThan(0);
  });

  test("다섯 섹션이 모두 있다", () => {
    render(<App />);

    Object.values(SECTION_IDS).forEach((id) => {
      expect(document.getElementById(id)).not.toBeNull();
    });
  });

  test("내용이 있는 섹션마다 제목(h2)에 텍스트가 있다", () => {
    render(<App />);

    const sectionIds = Object.values(SECTION_IDS).filter(
      (id) => id !== SECTION_IDS.about,
    );

    sectionIds.forEach((id) => {
      const { section } = getSection({ id });
      const heading = within(section).getByRole("heading", { level: 2 });

      expect(heading.textContent?.trim()).not.toBe("");
    });
  });

  test("경력 섹션에 회사, 기간, 대표 업무 3줄이 보인다", () => {
    render(<App />);

    const { section } = getSection({ id: SECTION_IDS.experience });
    const [experience] = siteContent.experiences;

    expect(within(section).getByText(/휴먼컨설팅그룹/)).toBeInTheDocument();
    expect(within(section).getByText("2023.10 – 현재")).toBeInTheDocument();
    expect(experience.highlights).toHaveLength(3);

    experience.highlights.forEach((highlight) => {
      expect(within(section).getByText(highlight)).toBeInTheDocument();
    });
  });

  test("성장 섹션에 velog 링크가 있다", () => {
    render(<App />);

    const { section } = getSection({ id: SECTION_IDS.growth });
    const hrefs = within(section)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));

    expect(hrefs).toContain("https://velog.io/@jaeminals/posts");
    expect(
      within(section).getByRole("link", { name: "velog에서 보기" }),
    ).toBeInTheDocument();
  });

  test("연락 섹션은 이메일 주소를 글자로 보여주고 mailto로 연결한다", () => {
    render(<App />);

    const { section } = getSection({ id: SECTION_IDS.contact });
    const link = within(section).getByRole("link", {
      name: "alsals982001@gmail.com",
    });

    expect(link).toHaveAttribute("href", "mailto:alsals982001@gmail.com");
    expect(link).not.toHaveAttribute("target");
  });

  test("화면 어디에도 전화번호 형태가 없다", () => {
    render(<App />);

    const { matches } = findPhoneNumbers({
      text: document.body.textContent ?? "",
    });

    expect(matches).toHaveLength(0);
  });
});
