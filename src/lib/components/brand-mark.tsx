/** 책상에 놓인 사진 두 장. 색은 글자색을 따른다. 탭 아이콘도 이 모양을 쓴다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path fill="currentColor" d="M3 2h14v18H3zM20 15h9v7h-9z" />
    </svg>
  )
}
