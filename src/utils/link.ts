interface IExternalLinkProps {
  target?: "_blank";
  rel?: "noopener noreferrer";
}

/**
 * 외부 링크면 새 탭 속성을, 아니면 빈 객체를 돌려준다
 * @param isExternal 새 탭으로 열어야 하는 외부 링크인지 여부
 * @return linkProps a 태그에 펼쳐 넣을 target·rel 속성
 */
export function getExternalLinkProps({ isExternal }: { isExternal: boolean }): {
  linkProps: IExternalLinkProps;
} {
  if (!isExternal) {
    return { linkProps: {} };
  }

  return { linkProps: { target: "_blank", rel: "noopener noreferrer" } };
}
