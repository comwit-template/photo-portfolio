/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 이름, 시리즈, 문의에서 고르는 답처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  label: { series: '시리즈', about: '소개', contact: '촬영 문의' },
  table: {
    scatter: '흩어 놓기',
    gather: '시리즈별 보기',
    reset: '처음 자리로',
    /** 한 번이라도 옮기면 사라진다. */
    hint: { mouse: '사진을 끌어 옮겨 보세요', touch: '꾹 눌러 옮겨 보세요' },
  },
  form: {
    services: { label: '촬영 분야', name: '촬영 분야', hint: '복수 선택 가능' },
    timing: { label: '촬영 희망 시기', name: '촬영 희망 시기' },
    budget: { label: '촬영 예산', name: '예산' },
    place: { label: '촬영 장소 (선택)', name: '촬영 장소', placeholder: '통영에 있는 작업실' },
    name: { label: '이름' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
    email: { label: '이메일 (선택)', name: '이메일', placeholder: 'name@example.com' },
    note: {
      label: '요청 사항 (선택)',
      name: '요청 사항',
      placeholder: '희망 날짜, 사진 용도, 필요한 장수 등',
    },
    photos: { label: '참고 사진 (선택)', name: '사진', hint: '최대 5장' },
    work: { label: '참고 시리즈' },
    submit: '문의 보내기',
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 보관 기간을 맞게 고친다. */
  consent: {
    label: '개인정보 수집·이용에 동의합니다.',
    rows: [
      ['수집 항목', '이름, 연락처, 이메일, 적어 주신 글과 사진'],
      ['이용 목적', '촬영 상담 및 답변'],
      ['보관 기간', '상담을 마친 뒤 1년까지'],
    ],
    note: '동의를 거부할 수 있습니다. 동의하지 않으시면 이메일로 문의해 주세요.',
  },
} as const
