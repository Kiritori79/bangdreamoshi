import { useEffect, useRef, useState } from 'react'
import { BandGrid } from './components/BandGrid'
import { bands, initialSelections } from './data/bands'
import {
  buildExportFileName,
  captureExportImage,
  downloadDataUrl,
  preloadImage,
  withTimeout,
} from './utils/prepareExport'
import './App.css'

function App() {
  const [selections, setSelections] = useState(initialSelections)
  const [userCn, setUserCn] = useState('')
  const exportRef = useRef<HTMLDivElement>(null)
  const exportBtnRef = useRef<HTMLButtonElement>(null)
  const exportingRef = useRef(false)

  useEffect(() => {
    preloadImage('/assets/title.png')
  }, [])

  const selectedCount = Object.values(selections).filter((names) => names.length > 0).length

  const handleToggleMember = (bandId: string, memberName: string) => {
    setSelections((prev) => {
      const current = prev[bandId] ?? []
      const next = current.includes(memberName)
        ? current.filter((name) => name !== memberName)
        : [...current, memberName]
      return { ...prev, [bandId]: next }
    })
  }

  const handleExport = async () => {
    if (!exportRef.current || exportingRef.current) return

    const fileName = buildExportFileName(userCn)
    const btn = exportBtnRef.current

    exportingRef.current = true
    if (btn) {
      btn.disabled = true
      btn.textContent = '导出中…'
    }

    try {
      const dataUrl = await withTimeout(
        captureExportImage(exportRef.current),
        15000,
        '导出超时，请重试',
      )
      downloadDataUrl(dataUrl, fileName)
    } catch (err) {
      console.error('导出失败', err)
      alert('导出失败，请重试')
    } finally {
      exportingRef.current = false
      if (btn) {
        btn.disabled = false
        btn.textContent = '导出图片'
      }
    }
  }

  return (
    <div className="app">
      <div className="phone-shell">
        <div ref={exportRef} className="export-canvas">
          <header className="app__header">
            <div className="app__title-row">
              <span className="app__title-cn">{userCn.trim() || '我'}的</span>
              <img
                src="/assets/title.png"
                alt="BanG Dream!"
                className="app__title-img"
                loading="eager"
                decoding="async"
              />
              <span className="app__title-text">推し图鉴</span>
            </div>
          </header>

          <BandGrid
            bands={bands}
            selections={selections}
            onToggleMember={handleToggleMember}
            screenshotMode={false}
          />

          <footer className="app__footer">
            <p className="app__credit">制表人 雾鸟kiritori</p>
          </footer>
        </div>

        <div className="app__controls">
          <label className="cn-field">
            <span className="cn-field__label">CN</span>
            <input
              type="text"
              className="cn-field__input"
              placeholder="填写你的 CN"
              value={userCn}
              onChange={(e) => setUserCn(e.target.value)}
              maxLength={20}
            />
          </label>
          <span className="app__progress">
            已选 <strong>{selectedCount}</strong>/{bands.length}
          </span>
          <button
            ref={exportBtnRef}
            type="button"
            className="export-btn"
            onClick={handleExport}
          >
            导出图片
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
