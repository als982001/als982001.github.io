import { useCallback, useState } from "react";

/**
 * 겹친 카드 중 앞에 나와 있는 카드 id를 관리한다
 * @param initialId 처음에 앞에 둘 카드 id
 * @return frontId 지금 앞에 있는 카드 id, bringToFront 카드를 앞으로 가져오는 함수
 */
export function useFrontCard({ initialId }: { initialId: string }): {
  frontId: string;
  bringToFront: ({ id }: { id: string }) => void;
} {
  const [frontId, setFrontId] = useState(initialId);

  const bringToFront = useCallback(({ id }: { id: string }) => {
    setFrontId(id);
  }, []);

  return { frontId, bringToFront };
}
