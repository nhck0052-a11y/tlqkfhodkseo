import { useMemo, useState } from 'react'
import './App.css'

type ChecklistItem = {
  id: string
  label: string
  hint: string
}

const checklist: ChecklistItem[] = [
  {
    id: 'alt',
    label: '이미지 대체 텍스트 제공',
    hint: '의미 있는 이미지에는 맥락이 담긴 alt 텍스트를 작성합니다.',
  },
  {
    id: 'heading',
    label: '제목 구조 계층 유지',
    hint: 'h1부터 순서대로 사용하고 단계를 건너뛰지 않습니다.',
  },
  {
    id: 'keyboard',
    label: '키보드만으로 조작 가능',
    hint: 'Tab/Shift+Tab으로 모든 인터랙션 요소에 접근할 수 있어야 합니다.',
  },
  {
    id: 'contrast',
    label: '텍스트 명도 대비 충족',
    hint: '일반 텍스트는 4.5:1 이상, 큰 텍스트는 3:1 이상을 권장합니다.',
  },
]

function App() {
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const completedCount = useMemo(
    () => checklist.filter((item) => checked[item.id]).length,
    [checked],
  )

  const progressPercent = Math.round((completedCount / checklist.length) * 100)

  const handleToggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <main className="page">
      <section className="panel" aria-labelledby="title">
        <p className="eyebrow">TLQKF Accessibility</p>
        <h1 id="title">접근성 점검 체크리스트</h1>
        <p className="description">
          배포 전 핵심 항목을 빠르게 검토할 수 있는 기본 체크리스트입니다.
        </p>

        <div className="progress-wrap" aria-live="polite">
          <div
            className="progress-bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
            aria-label="점검 진행률"
          >
            <span style={{ width: `${progressPercent}%` }} />
          </div>
          <p className="progress-text">
            완료 {completedCount}/{checklist.length} ({progressPercent}%)
          </p>
        </div>

        <ul className="list" aria-label="접근성 점검 항목 목록">
          {checklist.map((item) => {
            const inputId = `check-${item.id}`

            return (
              <li key={item.id} className="list-item">
                <input
                  id={inputId}
                  type="checkbox"
                  checked={Boolean(checked[item.id])}
                  onChange={() => handleToggle(item.id)}
                />
                <label htmlFor={inputId}>
                  <strong>{item.label}</strong>
                  <span>{item.hint}</span>
                </label>
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}

export default App
