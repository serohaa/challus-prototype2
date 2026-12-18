/**
 * Animated Dropdown (emerald-ui, MIT) — 챌러스에 맞게 JSX로 옮기고 아래를 추가했어요.
 *  - 트리거 버튼은 챌러스 입력칸(.field) 모양, 항목은 선택 가능한 버튼
 *  - disabled 항목(회색), 선택 값 표시, 항목 대신 다른 패널(달력)을 보여주는 `panel`
 * 열고 닫는 애니메이션(페이드·슬라이드·항목 순차 등장)과 바깥 클릭으로 닫기는 원본 그대로예요.
 */
import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { cn } from '@/lib/utils'

function useClickOutside(ref, handler) {
  useEffect(() => {
    const onDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) handler()
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [ref, handler])
}

export default function AnimatedDropdown({
  items = [], // [{ key, label, disabled }]
  text, // 트리거에 보이는 글자
  placeholder = '선택',
  open,
  onOpenChange,
  onSelect,
  panel, // 있으면 항목 목록 대신 이 내용을 보여줌 (예: 달력)
  panelWide = false,
  listClassName,
  className,
}) {
  const wrapperRef = useRef(null)
  useClickOutside(wrapperRef, () => open && onOpenChange(false))

  return (
    <div ref={wrapperRef} data-state={open ? 'open' : 'closed'} className={cn('group relative', className)}>
      <button type="button" className="field" aria-haspopup="listbox" aria-expanded={open} onClick={() => onOpenChange(!open)}>
        <span className={cn('flex-1 text-left', !text && 'text-muted-foreground')}>{text || placeholder}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2, ease: 'easeInOut' }}>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{ transformOrigin: 'top right' }}
            className={cn(
              'absolute right-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-md',
              'border-2 border-slate-200 bg-slate-100 shadow-lg',
              panel && panelWide ? 'w-auto' : 'w-full'
            )}
          >
            {panel ? (
              <div className="bg-white">{panel}</div>
            ) : (
              <motion.div className={listClassName} initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.03 } } }}>
                {items.map((item) => (
                  <motion.button
                    type="button"
                    key={item.key}
                    disabled={item.disabled}
                    onClick={() => onSelect(item)}
                    variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                    className={cn(
                      'inline-block w-full px-3 py-3 text-right text-xs',
                      'border-b-2 border-slate-200 last:border-b-0',
                      'bg-slate-50 transition-colors duration-150 hover:bg-slate-200',
                      item.disabled && 'cursor-default text-[#c4c4c4] hover:bg-slate-50'
                    )}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
