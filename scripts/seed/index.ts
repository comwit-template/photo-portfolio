import 'server-only'
import { uploadPhotos } from './images'
import { samplePhotos, seedSite } from './site'

try {
  const photos = await uploadPhotos(samplePhotos(), '.agents/state/seed-photos.json')
  const { added, siteKept } = await seedSite(photos)
  console.log(
    `시리즈 ${added}개를 새로 등록했습니다. ` +
      (siteKept
        ? '저장된 정보와 화면이 있어 그대로 두었습니다.'
        : '이름과 연락처, 화면, 문의에서 고르는 답, 사진도 저장했습니다.'),
  )
} catch (error) {
  console.error(
    '견본을 옮기지 못했습니다. DB와 저장소 연결, 마이그레이션을 확인한 뒤 다시 실행하세요. 이미 옮긴 것은 건너뜁니다.',
  )
  // DB 오류에는 연결 정보가 섞일 수 있어 종류만 남긴다.
  console.error(error instanceof Error ? error.name : 'UnknownError')
  process.exitCode = 1
}
