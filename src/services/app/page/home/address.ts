/** 크게 보는 사진은 주소에 남는다. 뒤로 가기로 닫히고, 주소를 보내면 같은 사진이 열린다. */
const OPENED = 'photo-opened-here'

export function openPhoto(key: string) {
  window.history.pushState({ [OPENED]: true }, '', `?photo=${key}`)
}
// 지금 상태를 그대로 넘기면 Next 가 제 것으로 알고 화면에 알리지 않는다. 우리 표시만 다시 적는다.
export function showPhoto(key: string) {
  window.history.replaceState({ [OPENED]: isOpenedHere() }, '', `?photo=${key}`)
}
export function closePhoto() {
  if (isOpenedHere()) window.history.back()
  else window.history.replaceState(null, '', window.location.pathname)
}
const isOpenedHere = () => Boolean(window.history.state?.[OPENED])
