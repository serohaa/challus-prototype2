import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { WheelColumns } from '@/components/ui/xevrion-wheel-picker'

const UNITS = ['일', '주']
const COUNTS = Array.from({ length: 10 }, (_, i) => String(i + 1)) // 최대 10회

/** 인증 횟수를 [일/주] [1~10회] 휠로 고르는 시트 */
export function CountSheet({ open, unit, count, onOk, onClear, onClose }) {
  const [u, setU] = useState(0)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!open) return
    setU(unit === 'week' ? 1 : 0)
    setN(Math.min(Math.max(+count || 1, 1), 10) - 1)
  }, [open])

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent variant="sheet" overlayClassName="bg-transparent backdrop-blur-none" className="shadow-[0_-10px_40px_rgba(0,0,0,.14)]">
        <div className="flex items-center justify-between text-[15px]">
          <DialogTitle>인증 횟수</DialogTitle>
          <button onClick={onClose} className="h-8 min-w-11 text-right text-muted-foreground">닫기</button>
        </div>
        <WheelColumns
          className="mt-3 pb-3"
          columns={[
            { label: '일 또는 주', options: UNITS, index: u, onIndexChange: setU },
            { label: '횟수', options: COUNTS, index: n, onIndexChange: setN },
          ]}
        />
        <output className="mb-3 block text-center text-4xl font-semibold tracking-[-0.03em] tabular-nums">
          <span className="mr-2 text-2xl font-medium tracking-normal text-muted-foreground">{UNITS[u]}</span>
          {n + 1}회
        </output>
        <div className="grid grid-cols-[1fr_2fr] gap-2.5">
          <Button variant="secondary" className="h-[54px] rounded-2xl text-[15px] font-medium" onClick={onClear}>지우기</Button>
          <Button className="h-[54px] rounded-2xl text-[15px] font-medium" onClick={() => onOk(u === 1 ? 'week' : 'day', String(n + 1))}>선택 완료</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
