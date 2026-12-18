import { createContext, useContext, useRef, useState, useEffect } from 'react'

// 팝업(Popover·Dialog)을 375px 앱 화면 안에 그리기 위한 컨테이너
const AppContainerContext = createContext(null)
export const useAppContainer = () => useContext(AppContainerContext)

export function AppFrame({ children }) {
  const ref = useRef(null)
  const [el, setEl] = useState(null)
  useEffect(() => setEl(ref.current), [])
  // iOS는 16px 미만 입력칸을 누르면 화면이 확대되므로 iOS에서만 별도 처리(index.css의 .ios)
  useEffect(() => {
    const ua = navigator.userAgent
    if (/iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
      document.documentElement.classList.add('ios')
    }
  }, [])
  // 유즈베리처럼 아주 좁은 상자(300px 미만)에 들어가면 375px 화면 그대로 비율만 줄여서 보여줌
  const [fit, setFit] = useState(null)
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      if (w > 0 && w < 300) {
        const s = w / 375
        setFit({ position: 'absolute', left: 0, top: 0, width: 375, height: h / s, transform: `scale(${s})`, transformOrigin: '0 0' })
      } else setFit(null)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return (
    <div id="app" ref={ref} className="app-frame" style={fit || undefined}>
      <AppContainerContext.Provider value={el}>{el ? children : null}</AppContainerContext.Provider>
    </div>
  )
}
