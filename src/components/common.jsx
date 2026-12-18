import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { IMG } from '@/assets'

// 큰 버튼 (높이 65px, 둥근 모서리 20px)
export const BIG = 'h-[65px] w-full rounded-[20px] text-[15px] font-medium disabled:bg-[#ddd] disabled:text-[#888] disabled:opacity-100'
export const BIG_SM = 'h-[54px] w-full rounded-2xl text-sm font-medium'

export const BigButton = ({ className, ...p }) => <Button className={cn(BIG, className)} {...p} />

export const Logo = ({ className }) => <img src={IMG.logo} alt="Challus" className={cn('mx-auto block w-[111px]', className)} />

export const BackIcon = () => (
  <svg width="12" height="22" viewBox="0 0 12 22" fill="none" stroke="#444" strokeWidth="2" strokeLinecap="round">
    <path d="M10 2L2 11l8 9" />
  </svg>
)

export const BackButton = ({ onClick, className }) => (
  <button aria-label="뒤로가기" onClick={onClick} className={cn('absolute left-3.5 top-[53px] z-10 grid h-11 w-11 place-items-center', className)}>
    <BackIcon />
  </button>
)

export const CloseX = ({ onClick, label = '닫기' }) => (
  <button aria-label={label} onClick={onClick} className="absolute right-1.5 top-1.5 grid h-11 w-11 place-items-center">
    <svg width="16" height="16" stroke="#888" strokeWidth="2" strokeLinecap="round">
      <path d="M1 1l14 14M15 1L1 15" />
    </svg>
  </button>
)

export const DDay = ({ children }) => (
  <span className="inline-block justify-self-end rounded-[10px] bg-primary px-[9px] py-0.5 text-[9px] text-primary-foreground">{children}</span>
)
