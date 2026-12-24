import { fn } from 'storybook/test'

/** 스토리북에서는 실제 로그인 주소를 부르지 않는다. */
const failed = async () => ({ error: { message: '스토리북에서는 로그인하지 않아요.' } })
export const adminAuth = {
  signIn: { email: fn(failed) },
  changePassword: fn(async () => ({ error: null })),
  signOut: fn(failed),
}
