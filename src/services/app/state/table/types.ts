/** 책상 크기에 대한 비율(%). 화면 크기가 바뀌어도 같은 자리에 있다. */
export type Offset = { x: number; y: number }
export type TableState = {
  /** 시리즈별로 모아 놓았는지. */
  gathered: boolean | null
  /** 손님이 옮긴 사진이 처음 자리에서 벗어난 만큼. */
  moves: Record<string, Offset>
  /** 마지막에 만진 사진이 맨 위에 온다. */
  stack: string[]
}
export type TableActions = {
  arrange(gathered: boolean): void
  move(key: string, offset: Offset): void
  raise(key: string): void
  reset(): void
}
