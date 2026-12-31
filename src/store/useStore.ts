import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { appStorage } from '../storage'
import { pruneAnswers, type Answers } from '../logic/questions'

export interface SavedResult {
  id: string
  savedAt: string
  name: string
  answers: Answers
}

// 要和雲端硬碟同步的資料
export interface SyncData {
  saved: SavedResult[]
  // 刪掉過的紀錄編號：同步時用來分辨「這筆刪掉了」和「對方還沒拿到」
  deleted: string[]
}

export type TextSize = 'large' | 'xlarge'

interface State extends SyncData {
  answers: Answers
  textSize: TextSize
  googleEmail: string | null
  lastSync: string | null
  setAnswer: <K extends keyof Answers>(key: K, value: Answers[K]) => void
  resetAnswers: () => void
  saveResult: (name: string) => void
  removeSaved: (id: string) => void
  setTextSize: (s: TextSize) => void
  setGoogle: (email: string | null) => void
  setLastSync: (t: string | null) => void
  replaceSaved: (data: SyncData) => void
  clearAll: () => void
}

export const STORE_KEY = 'dementia-care-check'

export const useStore = create<State>()(
  persist(
    (setState, getState) => ({
      answers: {},
      saved: [],
      deleted: [],
      textSize: 'large',
      googleEmail: null,
      lastSync: null,
      setAnswer: (key, value) => setState((s) => ({ answers: pruneAnswers({ ...s.answers, [key]: value }) })),
      resetAnswers: () => setState({ answers: {} }),
      saveResult: (name) => {
        const item: SavedResult = {
          id: `${Date.now()}`,
          savedAt: new Date().toISOString(),
          name: name.trim() || '我的檢測結果',
          answers: getState().answers,
        }
        setState((s) => ({ saved: [item, ...s.saved].slice(0, 20) }))
      },
      removeSaved: (id) => setState((s) => ({ saved: s.saved.filter((x) => x.id !== id), deleted: [...s.deleted, id] })),
      setTextSize: (textSize) => setState({ textSize }),
      setGoogle: (googleEmail) => setState({ googleEmail }),
      setLastSync: (lastSync) => setState({ lastSync }),
      replaceSaved: ({ saved, deleted }) => setState({ saved, deleted }),
      // deleted 不清：只有編號，清掉的話，還沒同步就登出時，刪掉的紀錄會從雲端回來
      clearAll: () => setState({ answers: {}, saved: [], googleEmail: null, lastSync: null }),
    }),
    {
      name: STORE_KEY,
      storage: createJSONStorage(() => appStorage),
      partialize: (s) => ({ answers: s.answers, saved: s.saved, deleted: s.deleted, textSize: s.textSize, googleEmail: s.googleEmail, lastSync: s.lastSync }),
    },
  ),
)
