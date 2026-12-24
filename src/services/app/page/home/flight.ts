/** 사진이 한 자리에서 다른 자리로 날아가는 움직임. 크기와 자리만 바꾸고 비율은 그대로 둔다. */
const EASE = 'cubic-bezier(0.2, 0.75, 0.15, 1)'
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const findPrint = (key: string) =>
  document.querySelector<HTMLElement>(`[data-print="${CSS.escape(key)}"]`)

/** `box` 자리에서 `element` 의 자리로(또는 거꾸로) 옮긴다. */
export function fly(
  element: Element,
  box: DOMRect,
  { back = false, duration = 460, delay = 0 } = {},
): Promise<unknown> {
  if (calm()) return Promise.resolve()
  const own = element.getBoundingClientRect()
  if (!own.width || !box.width) return Promise.resolve()
  const away = {
    transformOrigin: '0 0',
    transform: `translate(${box.x - own.x}px, ${box.y - own.y}px) scale(${box.width / own.width}, ${box.height / own.height})`,
  }
  const home = { transformOrigin: '0 0', transform: 'none' }
  return element
    .animate(back ? [home, away] : [away, home], { duration, delay, easing: EASE, fill: 'both' })
    .finished.then((flight) => {
      if (!back) flight.cancel()
    })
    .catch(() => {})
}

/** 새로 놓는 사진은 제자리에서 나타난다. */
export function appear(element: Element, delay: number) {
  if (calm()) return
  element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay, fill: 'backwards' })
}
