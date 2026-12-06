// 한국 휴대폰 번호 형태 (010, 011, 016~019로 시작)
// 국내 표기(앞자리 0)와 국제 표기(+82 뒤에 0을 뺀 번호)를 모두 잡고,
// 각 자리는 하이픈·공백·점으로 나누거나 붙여 쓸 수 있다
const PHONE_NUMBER_PATTERN =
  /(?:\+82[\s.-]?|0)1[016789][\s.-]?\d{3,4}[\s.-]?\d{4}/g;

/**
 * 텍스트에서 한국 휴대폰 번호 형태를 찾는다
 * @param text 검사할 텍스트
 * @return matches 찾은 번호 문자열 목록 (없으면 빈 배열)
 */
export function findPhoneNumbers({ text }: { text: string }): {
  matches: string[];
} {
  const matches = text.match(PHONE_NUMBER_PATTERN) ?? [];

  return { matches };
}
