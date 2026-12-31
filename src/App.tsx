import { useEffect, useState } from 'react'
import { useStore } from './store/useStore'
import { HomeHeartIcon } from './components/icons'
import Home from './pages/Home'
import Quiz from './pages/Quiz'
import Result from './pages/Result'
import EditAnswers from './pages/EditAnswers'
import Barthel from './pages/Barthel'
import Disability from './pages/Disability'
import Resources from './pages/Resources'
import Nearby from './pages/Nearby'
import Saved from './pages/Saved'
import Privacy from './pages/Privacy'
import Licenses from './pages/Licenses'
import Sources from './pages/Sources'
import Stages from './pages/Stages'
import Guide from './pages/Guide'
import ReadAloud from './components/ReadAloud'
import VisitCount from './components/VisitCount'

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash || '#/')
  useEffect(() => {
    const on = () => setHash(window.location.hash || '#/')
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

const PAGES: Record<string, { title: string; el: () => React.ReactElement }> = {
  '#/': { title: '失智照護小幫手', el: () => <Home /> },
  '#/check': { title: '資格檢測', el: () => <Quiz /> },
  '#/result': { title: '檢測結果', el: () => <Result /> },
  '#/edit': { title: '修改答案', el: () => <EditAnswers /> },
  '#/barthel': { title: '外籍看護與巴氏量表', el: () => <Barthel /> },
  '#/disability': { title: '身心障礙證明', el: () => <Disability /> },
  '#/resources': { title: '資源與電話', el: () => <Resources /> },
  '#/nearby': { title: '找附近的服務', el: () => <Nearby /> },
  '#/stages': { title: '依失智程度找服務', el: () => <Stages /> },
  '#/guide': { title: '申請前要知道的事', el: () => <Guide /> },
  '#/saved': { title: '我的紀錄', el: () => <Saved /> },
  '#/privacy': { title: '隱私權政策', el: () => <Privacy /> },
  '#/licenses': { title: '授權與免責聲明', el: () => <Licenses /> },
  '#/sources': { title: '資料來源', el: () => <Sources /> },
}

export default function App() {
  const hash = useHash()
  const textSize = useStore((s) => s.textSize)
  const setTextSize = useStore((s) => s.setTextSize)
  const key = hash.split('?')[0]
  const page = PAGES[key] ?? PAGES['#/']
  const isHome = page === PAGES['#/']
  // 這幾頁內容多，桌面版用和首頁一樣的寬版
  const wide = key === '#/resources' || key === '#/disability' || key === '#/stages'

  useEffect(() => {
    document.documentElement.classList.toggle('xlarge', textSize === 'xlarge')
  }, [textSize])

  useEffect(() => {
    document.title = page.title === '失智照護小幫手' ? page.title : `${page.title}｜失智照護小幫手`
  }, [page])

  return (
    <>
      <header className="top">
        <div className="bar">
          <a className="brand" href="#/">
            <span className="brand-icon">
              <HomeHeartIcon />
            </span>
            失智照護小幫手
          </a>
          <button
            className="size-btn"
            onClick={() => setTextSize(textSize === 'large' ? 'xlarge' : 'large')}
            aria-label={textSize === 'large' ? '把字放大' : '把字變回原本大小'}
            aria-pressed={textSize === 'xlarge'}
          >
            <span className="size-a" aria-hidden="true">{textSize === 'large' ? 'A+' : 'A−'}</span>
            {textSize === 'large' ? '字放大' : '字變小'}
          </button>
        </div>
      </header>
      <main className="wrap">
        <div className="page-tools no-print">
          <ReadAloud />
        </div>
        {isHome ? page.el() : <div className={wide ? 'page wide' : 'page'}>{page.el()}</div>}
        <footer className="foot no-print">
          {/* 首頁有這張卡片、電話頁就是這一頁，不重複放 */}
          {!isHome && key !== '#/resources' && <a href="#/resources">資源與電話</a>}
          <a href="#/guide?topic=words">名詞小字典</a>
          <a href="#/sources">資料來源</a>
          <a href="#/privacy">隱私權政策</a>
          <a href="#/licenses">授權與免責</a>
        </footer>
        <div className="foot-meta no-print">
          <VisitCount />
          <p className="publisher">發布者：acacia</p>
        </div>
      </main>
    </>
  )
}
