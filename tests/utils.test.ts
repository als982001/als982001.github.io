import { describe, expect, test } from "vitest";

import { getExternalLinkProps } from "../src/utils/link";
import { findPhoneNumbers } from "../src/utils/privacy";

describe("findPhoneNumbers", () => {
  test.each([
    "연락처 010 1234 5678",
    "010-1234-5678",
    "01012345678",
    "+82 10-1234-5678",
    "+821012345678",
    "tel:01012345678",
  ])("휴대폰 번호 형태를 찾는다: %s", (text) => {
    const { matches } = findPhoneNumbers({ text });

    expect(matches).toHaveLength(1);
  });

  test.each(["2023.10 – 현재", "2023-12-06", "1234-5678"])(
    "번호가 아닌 숫자 표기는 잡지 않는다: %s",
    (text) => {
      const { matches } = findPhoneNumbers({ text });

      expect(matches).toHaveLength(0);
    },
  );
});

describe("getExternalLinkProps", () => {
  test("외부 링크면 새 탭 속성을 준다", () => {
    const { linkProps } = getExternalLinkProps({ isExternal: true });

    expect(linkProps).toEqual({ target: "_blank", rel: "noopener noreferrer" });
  });

  test("외부 링크가 아니면 빈 객체를 준다", () => {
    const { linkProps } = getExternalLinkProps({ isExternal: false });

    expect(linkProps).toEqual({});
  });
});
