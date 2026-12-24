/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 이름, 시리즈, 문의에서 고르는 답처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  label: { series: '시리즈', about: '소개', contact: '촬영 문의' },
  table: {
    scatter: '흩어 놓기',
    gather: '모아 보기',
    reset: '처음 자리로',
    /** 한 번이라도 옮기면 사라진다. */
    hint: { mouse: '사진을 끌어 옮겨 보세요', touch: '꾹 눌러 옮겨 보세요' },
  },
  form: {
    services: { label: '무엇을 찍을까요?', name: '찍을 것', hint: '여러 개 고를 수 있어요.' },
    timing: { label: '언제쯤인가요?', name: '시기' },
    budget: { label: '생각하시는 예산이 있나요?', name: '예산' },
    place: { label: '촬영할 곳 (선택)', name: '촬영할 곳', placeholder: '예: 통영, 작업실' },
    name: { label: '이름' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
    email: { label: '이메일 (선택)', name: '이메일', placeholder: 'name@example.com' },
    note: {
      label: '남길 이야기 (선택)',
      name: '남길 이야기',
      placeholder: '어디에 쓸 사진인지, 몇 장쯤 필요한지 편하게 적어 주세요.',
    },
    photos: { label: '참고할 사진 (선택)', name: '사진', hint: '5장까지 올릴 수 있어요.' },
    work: { label: '보고 온 시리즈' },
    submit: '문의 보내기',
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 보관 기간을 맞게 고친다. */
  consent: {
    label: '개인정보 수집과 이용에 동의합니다',
    rows: [
      ['모으는 정보', '이름, 연락처, 이메일, 적어 주신 글과 사진'],
      ['쓰는 곳', '촬영 상담과 답장'],
      ['보관 기간', '상담을 마친 뒤 1년까지'],
    ],
    note: '동의하지 않으셔도 됩니다. 그때는 이메일로 문의해 주세요.',
  },
} as const
