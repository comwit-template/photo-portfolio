import { action, OnError } from '@comwit/state'
import { adminRoutes } from '@/lib/admin-routes'
import { toast } from '@/lib/components/ui/toast'
import { popup } from '@/lib/popup'
import type { WorkInput } from '@/lib/site'
import type { AppContext } from '@/lib/state'
import { work as api } from '@/services/admin/api/work'
import { work } from '../model'
import type { WorkActions } from '../types'

const toastError = (error: unknown) =>
  toast.error(error instanceof Error ? error.message : '저장하지 못했어요.')

export const manageActions = action<WorkActions, AppContext>(({ state, context }) => {
  class ManageActions {
    private model = state(work)

    setPage(page: number) {
      this.model.page = page
    }

    private async finish(message: string) {
      await this.model.list.query({ page: this.model.page, limit: 20 })
      toast.success(message)
      context.router.push(adminRoutes.works)
    }

    @OnError(toastError)
    async save(id: string | null, input: WorkInput) {
      this.model.isSaving = true
      try {
        const saved = await api.save(id, input)
        this.model.detail.set({ ...input, id: saved }, { arg: saved })
        await this.finish(id ? '시리즈를 고쳤어요.' : '시리즈를 등록했어요.')
      } finally {
        this.model.isSaving = false
      }
    }

    @OnError(toastError)
    async move(id: string, to: 'up' | 'down') {
      if (this.model.isSaving) return
      this.model.isSaving = true
      try {
        await api.move(id, to)
        await this.model.list.query({ page: this.model.page, limit: 20 })
      } finally {
        this.model.isSaving = false
      }
    }

    @OnError(toastError)
    async remove(id: string) {
      const confirmed = await popup.confirm({
        title: '시리즈를 지울까요?',
        description: '홈페이지에서 바로 사라져요. 잠깐 내리려면 공개를 꺼 주세요.',
        destructive: true,
      })
      if (!confirmed) return
      this.model.isSaving = true
      try {
        await api.remove(id)
        await this.finish('시리즈를 지웠어요.')
      } finally {
        this.model.isSaving = false
      }
    }
  }
  return new ManageActions()
})
