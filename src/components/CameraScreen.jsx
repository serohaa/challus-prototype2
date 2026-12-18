import { useEffect, useState } from 'react'
import { IMG } from '@/assets'
import { BackButton } from '@/components/common'
import { cn } from '@/lib/utils'

const ZOOM = { '0.5': [0.7, '광각 0.5×'], '1': [1, '기본 1×'], '2': [2, '2배 줌 2×'], '3': [3, '3배 줌 3×'] }
const ZOOM_KEYS = ['0.5', '1', '2', '3']
const TIMERS = [['timer', '꺼짐'], ['t3', '3초'], ['t5', '5초'], ['t10', '10초']]

/** 촬영 화면: 프로토타입이라 예시 사진(손바닥 위 영양제)이 보인다 */
export function CameraScreen({ onBack, onShoot }) {
  const [zoom, setZoom] = useState('1')
  const [flashOn, setFlashOn] = useState(false)
  const [timer, setTimer] = useState(0)
  const [hint, setHint] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setHint(false), 2200)
    return () => clearTimeout(t)
  }, [])
  const [s] = ZOOM[zoom]
  const k = s > 1 ? (1 - s) * 0.7 : 0

  return (
    <section className="screen flex flex-col !p-0">
      <div className="relative h-[110px] flex-none">
        <BackButton onClick={onBack} />
      </div>
      <div className="relative aspect-[750/950] min-h-0 w-full flex-[0_1_auto] overflow-hidden bg-[#2b2621]">
        <div
          className="absolute left-[-21.47%] top-[-21.47%] h-[142.94%] w-[142.94%] transition-transform duration-300 ease-out"
          style={{ transform: `translate(${k * 5}%, ${k * -3}%) scale(${s})` }}
        >
          <img src={IMG.wide} alt="" className="absolute inset-0 block h-full w-full max-w-none" />
          <img
            src={IMG.view}
            alt="카메라 예시 화면: 손바닥 위의 영양제"
            className={cn('absolute left-[15.02%] top-[15.02%] block h-[69.96%] w-[69.96%] max-w-none transition-opacity duration-300', s < 1 && 'opacity-0')}
          />
        </div>
        <div className="pointer-events-none absolute bottom-[15.5%] left-[4.9%] right-[4.5%] top-[12.9%] rounded-[40px] border-2 border-white shadow-[0_0_0_999px_rgba(0,0,0,.3)]" />
        <img src={IMG.flip} alt="" className="absolute left-[88.5%] top-[3.8%] z-[1] h-auto w-[6.9%] brightness-0 invert [filter:brightness(0)_invert(1)_drop-shadow(0_0_2px_rgba(0,0,0,.45))]" />
        <div className="absolute bottom-[1.5%] left-[20%] z-[2] grid w-[64%] grid-cols-4">
          {ZOOM_KEYS.map((z) => (
            <button
              key={z}
              aria-label={`${z}배 줌`}
              aria-pressed={zoom === z}
              onClick={() => setZoom(z)}
              className={cn(
                'flex h-11 flex-col items-center justify-center gap-[5px] text-xs text-white/85 [text-shadow:0_0_4px_rgba(0,0,0,.55),0_1px_2px_rgba(0,0,0,.6)] before:h-[5px] before:w-[5px] before:rounded-full before:content-[""]',
                zoom === z && 'font-bold text-white before:bg-white'
              )}
            >
              {z}
            </button>
          ))}
        </div>
      </div>
      <div className="relative flex min-h-[110px] flex-1 items-center justify-between px-[54px]">
        <output
          className={cn(
            'pointer-events-none absolute left-1/2 top-[calc(50%-60px)] z-[3] -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-[22px] bg-primary px-7 py-2.5 text-center text-[13px] leading-[1.35] text-primary-foreground shadow-lg transition-opacity duration-300',
            hint ? 'opacity-100' : 'opacity-0'
          )}
        >
          카메라가 활성화되었어요
          <small className="block text-[10px] opacity-75">프로토타입이라 예시 사진이 보여요</small>
        </output>
        <button aria-label={'플래시 ' + (flashOn ? '켜짐' : '꺼짐')} onClick={() => setFlashOn(!flashOn)} className="grid h-11 w-11 place-items-center">
          <img src={flashOn ? IMG.flashOn : IMG.flash} alt="" className="h-8 w-8" />
        </button>
        <button aria-label="촬영" onClick={onShoot} className="h-20 w-20 rounded-full bg-primary shadow-[inset_0_0_0_10px_#222,inset_0_0_0_11px_#fff]" />
        <button aria-label={'타이머 ' + TIMERS[timer][1]} onClick={() => setTimer((timer + 1) % 4)} className="grid h-11 w-11 place-items-center">
          <img src={IMG[TIMERS[timer][0]]} alt="" className="h-8 w-8" />
        </button>
      </div>
    </section>
  )
}
