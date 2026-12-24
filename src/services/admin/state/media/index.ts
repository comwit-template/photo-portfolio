'use client'

export * from './types'

import { create } from '@comwit/state'
import { uploadActions } from './actions/upload'
import { media } from './model'
import type { MediaActions, MediaState } from './types'

export const useMedia = create<MediaState, MediaActions>(media, { actions: [uploadActions] })
