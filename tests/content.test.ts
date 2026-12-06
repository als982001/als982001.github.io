import { describe, expect, test } from "vitest";

import { SECTION_IDS } from "../src/constants/sectionIds";
import { siteContent } from "../src/data/content";
import { findPhoneNumbers } from "../src/utils/privacy";

describe("siteContent", () => {
  test("전화번호 형태가 하나도 없다", () => {
    const { matches } = findPhoneNumbers({ text: JSON.stringify(siteContent) });

    expect(matches).toHaveLength(0);
  });

  test("프로젝트는 Code Clash, Snap Voca 순서다", () => {
    expect(siteContent.projects.map((project) => project.id)).toEqual([
      "clash",
      "voca",
    ]);
  });

  test("PDF 문서는 이력서, 포트폴리오 순서다", () => {
    expect(siteContent.profile.documents.map((doc) => doc.href)).toEqual([
      "/resume.pdf",
      "/portfolio.pdf",
    ]);
  });

  test("모든 메뉴 항목이 실제 섹션 id를 가리킨다", () => {
    const sectionIds: string[] = Object.values(SECTION_IDS);

    siteContent.navItems.forEach(({ targetId }) => {
      expect(sectionIds).toContain(targetId);
    });
  });

  test("연차를 '3년째'처럼 상대 표현으로 쓰지 않는다", () => {
    expect(JSON.stringify(siteContent)).not.toContain("3년째");
  });
});
