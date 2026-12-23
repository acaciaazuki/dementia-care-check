import { BigLink, go } from '../components/ui'
import { EMERGENCY_NOTE } from '../data/info'
import { useStore } from '../store/useStore'
import { isComplete } from '../logic/questions'

export default function Home() {
  const answers = useStore((s) => s.answers)
  const resetAnswers = useStore((s) => s.resetAnswers)
  const started = Object.keys(answers).length > 0
  const done = isComplete(answers)

  return (
    <>
      <h1>家人失智了，可以申請哪些幫忙？</h1>
      <p>回答幾個簡單的問題，大部分只要按「是」或「否」，就能看到可以申請的服務、要去哪裡、打哪支電話。</p>

      {!started && (
        <BigLink to="#/check" hint="大約 10 題，3 分鐘">
          開始檢測
        </BigLink>
      )}
      {started && (
        <>
          <BigLink to={done ? '#/result' : '#/check'}>{done ? '看上次的結果' : '繼續上次的檢測'}</BigLink>
          <button
            className="big-btn outline"
            onClick={() => {
              resetAnswers()
              go('#/check')
            }}
          >
            重新開始檢測
          </button>
        </>
      )}

      <h2>想直接看申請方法</h2>
      <div className="menu">
        <BigLink to="#/barthel" outline icon="🧓" hint="巴氏量表怎麼做、誰可以不用做">
          外籍看護與巴氏量表
        </BigLink>
        <BigLink to="#/disability" outline icon="📄" hint="去哪裡辦、要帶什麼">
          身心障礙證明
        </BigLink>
        <BigLink to="#/resources" outline icon="📞" hint="1966、失智症關懷專線等">
          資源與電話
        </BigLink>
        <BigLink to="#/nearby" outline icon="📍" hint="失智據點、共照中心、照管中心">
          找附近的服務
        </BigLink>
        <BigLink to="#/saved" outline icon="🗂️" hint="存下來的結果">
          我的紀錄
        </BigLink>
      </div>

      <div className="emergency">{EMERGENCY_NOTE}</div>
    </>
  )
}
