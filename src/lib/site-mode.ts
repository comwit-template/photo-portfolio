/**
 * 견본 홈페이지인지 여부. 기본은 견본이다. 견본 내용을 보여 주고, 문의는 접수되지 않는다.
 *
 * 실제로 문의를 받을 때는 `open-site` 스킬을 따른다. DB와 저장소를 연결하고 견본을 옮긴 다음
 * `NEXT_PUBLIC_SITE_MODE=live` 를 넣으면 `src/services/app/state/source.ts` 가 실제 API 를 고른다.
 */
export const sampleSite = process.env.NEXT_PUBLIC_SITE_MODE !== 'live'
