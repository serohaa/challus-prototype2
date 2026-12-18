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
  return (
    <div id="app" ref={ref} className="app-frame">
      <AppContainerContext.Provider value={el}>{el ? children : null}</AppContainerContext.Provider>
    </div>
  )
}
