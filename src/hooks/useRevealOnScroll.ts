import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * 요소가 화면에 처음 들어왔는지 관찰한다. 한 번 보이면 관찰을 멈춘다
 * @return ref 관찰할 요소에 붙일 ref, isVisible 화면에 한 번이라도 들어왔는지 여부
 */
export function useRevealOnScroll<T extends HTMLElement>(): {
  ref: RefObject<T | null>;
  isVisible: boolean;
} {
  const ref = useRef<T>(null);

  // IntersectionObserver가 없는 환경에서는 처음부터 보여서 내용이 영영 숨는 일이 없게 한다
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const element = ref.current;

    if (isVisible || !element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const isIntersecting = entries.some((entry) => entry.isIntersecting);

        if (!isIntersecting) {
          return;
        }

        setIsVisible(true);

        observer.disconnect();
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [isVisible]);

  return { ref, isVisible };
}
