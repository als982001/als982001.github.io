import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";

import { Nav } from "../src/components/Nav/Nav";
import { siteContent } from "../src/data/content";

const { navItems, profile } = siteContent;

const renderNav = () => {
  render(<Nav name={profile.name} items={navItems} />);

  return { menu: screen.getByRole("list", { name: "섹션 이동" }) };
};

describe("Nav", () => {
  test("각 메뉴 링크가 해당 섹션 id를 가리킨다", () => {
    const { menu } = renderNav();

    navItems.forEach(({ label, targetId }) => {
      expect(within(menu).getByRole("link", { name: label })).toHaveAttribute(
        "href",
        `#${targetId}`,
      );
    });
  });

  test("메뉴 버튼을 누르면 펼쳐진다", async () => {
    const user = userEvent.setup();

    renderNav();

    const button = screen.getByRole("button", { name: "메뉴 열기" });

    expect(button).toHaveAttribute("aria-expanded", "false");

    await user.click(button);

    expect(button).toHaveAttribute("aria-expanded", "true");
  });

  test("펼친 메뉴에서 항목을 누르면 메뉴가 닫힌다", async () => {
    const user = userEvent.setup();
    const { menu } = renderNav();
    const button = screen.getByRole("button", { name: "메뉴 열기" });

    await user.click(button);
    await user.click(within(menu).getByRole("link", { name: "경력" }));

    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  test("펼친 메뉴는 Escape로 닫히고 포커스가 메뉴 버튼으로 돌아온다", async () => {
    const user = userEvent.setup();

    renderNav();

    const button = screen.getByRole("button", { name: "메뉴 열기" });

    await user.click(button);
    await user.keyboard("{Escape}");

    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveFocus();
  });
});
