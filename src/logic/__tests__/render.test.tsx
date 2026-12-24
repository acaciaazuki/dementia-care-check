import { describe, expect, it, vi } from 'vitest'
import { renderToString } from 'react-dom/server'

vi.mock('../../storage', () => ({ appStorage: { getItem: async () => null, setItem: async () => {}, removeItem: async () => {} } }))
;(globalThis as any).window = { location: { hash: '#/' }, addEventListener() {}, removeEventListener() {} }

const pages = ['Home', 'Quiz', 'Result', 'EditAnswers', 'Barthel', 'Disability', 'Resources', 'Nearby', 'Saved', 'Privacy', 'Licenses', 'Sources', 'Stages', 'Guide']

describe('每一頁都能顯示', () => {
  for (const name of pages) {
    it(name, async () => {
      const mod = await import(`../../pages/${name}.tsx`)
      const html = renderToString(<mod.default />)
      expect(html.length).toBeGreaterThan(50)
    })
  }
})
