import { useEffect, useState } from 'react'

// 375px 앱 화면 안에서만 뜨는 토스트 (화면 밖·주소창 쪽으로 새지 않도록 앱 프레임 기준으로 위치)
const listeners = new Set()
let seq = 0
export const toast = (message) => listeners.forEach((fn) => fn({ id: ++seq, message }))

export const TOAST_CLASS =
  'pointer-events-none z-[100] whitespace-nowrap rounded-[22px] bg-primary px-7 py-3 text-[13px] text-primary-foreground shadow-lg animate-in fade-in duration-200'

/** AppFrame 안에 한 번 두면 toast()가 화면 아래쪽 가운데에 표시돼요 */
export function Toaster() {
  const [t, setT] = useState(null)
  useEffect(() => {
    listeners.add(setT)
    return () => listeners.delete(setT)
  }, [])
  useEffect(() => {
    if (!t) return
    const h = setTimeout(() => setT(null), 2200)
    return () => clearTimeout(h)
  }, [t])
  if (!t) return null
  return (
    <output key={t.id} className={`${TOAST_CLASS} absolute bottom-[120px] left-1/2 -translate-x-1/2`}>
      {t.message}
    </output>
  )
}
