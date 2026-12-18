import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { WheelPicker } from '@/components/ui/xevrion-wheel-picker'
import { two } from '@/lib/challenge'

/** '13:05' -> { hour: 1, minute: 5, period: 'PM' } */
const parse = (v) => {
  const [h, m] = v.split(':').map(Number)
  return { hour: h % 12 || 12, minute: m, period: h >= 12 ? 'PM' : 'AM' }
}
/** { hour: 1, minute: 5, period: 'PM' } -> '13:05' */
const to24 = (t) => two((t.hour % 12) + (t.period === 'PM' ? 12 : 0)) + ':' + two(t.minute)

/** 오전/오후 · 시 · 분을 휠(드럼)로 돌려서 고르는 시간 선택 시트 */
export function TimeSheet({ open, title, value, defaultValue, onOk, onClear, onClose }) {
  const [time, setTime] = useState(parse(defaultValue))
  useEffect(() => {
    if (open) setTime(parse(value || defaultValue))
  }, [open])

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent variant="sheet" overlayClassName="bg-transparent backdrop-blur-none" className="shadow-[0_-10px_40px_rgba(0,0,0,.14)]">
        <div className="flex items-center justify-between text-[15px]">
          <DialogTitle>{title}</DialogTitle>
          <button onClick={onClose} className="h-8 min-w-11 text-right text-muted-foreground">닫기</button>
        </div>
        <div className="mt-3 flex justify-center">
          <WheelPicker value={time} onChange={setTime} className="w-full gap-4 rounded-none bg-transparent p-0 pb-3 shadow-none dark:shadow-none" />
        </div>
        <div className="mt-3 grid grid-cols-[1fr_2fr] gap-2.5">
          <Button variant="secondary" className="h-[54px] rounded-2xl text-[15px] font-medium" onClick={onClear}>지우기</Button>
          <Button className="h-[54px] rounded-2xl text-[15px] font-medium" onClick={() => onOk(to24(time))}>선택 완료</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
