import { resolveActions } from '@/lib/utils'

export * from './types'

import { attachPhotos } from './actions/attach-photos'
import { create } from './actions/create'

export const inquiry = resolveActions({ attachPhotos, create })
