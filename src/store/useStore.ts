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

export type TextSize = 'large' | 'xlarge'

interface State {
  answers: Answers
  saved: SavedResult[]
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
  replaceSaved: (list: SavedResult[]) => void
  clearAll: () => void
}

export const STORE_KEY = 'dementia-care-check'

export const useStore = create<State>()(
  persist(
    (setState, getState) => ({
      answers: {},
      saved: [],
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
      removeSaved: (id) => setState((s) => ({ saved: s.saved.filter((x) => x.id !== id) })),
      setTextSize: (textSize) => setState({ textSize }),
      setGoogle: (googleEmail) => setState({ googleEmail }),
      setLastSync: (lastSync) => setState({ lastSync }),
      replaceSaved: (saved) => setState({ saved }),
      clearAll: () => setState({ answers: {}, saved: [], googleEmail: null, lastSync: null }),
    }),
    {
      name: STORE_KEY,
      storage: createJSONStorage(() => appStorage),
      partialize: (s) => ({ answers: s.answers, saved: s.saved, textSize: s.textSize, googleEmail: s.googleEmail, lastSync: s.lastSync }),
    },
  ),
)
