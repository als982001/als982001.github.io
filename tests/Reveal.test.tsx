import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";

import { Reveal } from "../src/components/Reveal/Reveal";

type IntersectionCallback = (entries: { isIntersecting: boolean }[]) => void;

// 교차 콜백을 테스트에서 직접 부를 수 있게 붙잡아 두는 가짜 IntersectionObserver
const createObserverMock = () => {
  const observers: {
    callback: IntersectionCallback;
    observe: ReturnType<typeof vi.fn>;
    disconnect: ReturnType<typeof vi.fn>;
  }[] = [];

  class MockIntersectionObserver {
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
    takeRecords = vi.fn(() => []);

    constructor(callback: IntersectionCallback) {
      observers.push({
        callback,
        observe: this.observe,
        disconnect: this.disconnect,
      });
    }
  }

  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

  return { observers };
};

const getRevealElement = () => {
  const element = screen.getByText("내용").parentElement;

  if (!element) {
    throw new Error("Reveal 요소가 없다");
  }

  return { element };
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Reveal", () => {
  test("IntersectionObserver가 없으면 처음부터 보인다", () => {
    vi.stubGlobal("IntersectionObserver", undefined);

    render(
      <Reveal>
        <p>내용</p>
      </Reveal>,
    );

    const { element } = getRevealElement();

    expect(element).toHaveAttribute("data-visible", "true");
  });

  test("화면에 들어오면 보이고, 관찰을 해제한다", () => {
    const { observers } = createObserverMock();

    render(
      <Reveal>
        <p>내용</p>
      </Reveal>,
    );

    const { element } = getRevealElement();
    const [observer] = observers;

    expect(element).toHaveAttribute("data-visible", "false");
    expect(observer.observe).toHaveBeenCalledWith(element);

    act(() => {
      observer.callback([{ isIntersecting: true }]);
    });

    expect(element).toHaveAttribute("data-visible", "true");
    expect(observer.disconnect).toHaveBeenCalled();
  });

  test("화면 밖이면 계속 숨겨 둔다", () => {
    const { observers } = createObserverMock();

    render(
      <Reveal>
        <p>내용</p>
      </Reveal>,
    );

    act(() => {
      observers[0].callback([{ isIntersecting: false }]);
    });

    const { element } = getRevealElement();

    expect(element).toHaveAttribute("data-visible", "false");
  });

  test("언마운트하면 관찰을 정리한다", () => {
    const { observers } = createObserverMock();

    const { unmount } = render(
      <Reveal>
        <p>내용</p>
      </Reveal>,
    );

    unmount();

    expect(observers[0].disconnect).toHaveBeenCalled();
  });
});
