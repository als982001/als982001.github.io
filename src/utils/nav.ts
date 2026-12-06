import type { SectionId } from "../constants/sectionIds";
import type { INavItem } from "../types/content";

/**
 * 메뉴 항목 목록에서 섹션에 해당하는 라벨을 찾는다
 * @param items 메뉴 항목 목록
 * @param targetId 라벨을 찾을 섹션 id
 * @return label 찾은 라벨 (없으면 빈 문자열)
 */
export function findNavLabel({
  items,
  targetId,
}: {
  items: INavItem[];
  targetId: SectionId;
}): { label: string } {
  const navItem = items.find((item) => item.targetId === targetId);

  return { label: navItem?.label ?? "" };
}
