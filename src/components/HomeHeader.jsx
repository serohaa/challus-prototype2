import { Logo } from '@/components/common'

// 홈 상단: 로고 + 기록 · 알림 · 내 정보 아이콘
export function HomeHeader() {
  return (
    <div className="ml-1.5 mt-[62px] flex items-center gap-[21px]">
      <Logo className="mx-0 mr-auto" />
      <button aria-label="기록 관리" className="grid h-[26px] w-6 place-items-center">
        <svg width="24" height="24" viewBox="0 0 24 24"><rect x="1" y="3" width="22" height="20" rx="4" fill="#222" /><path d="M7 0v6M17 0v6" stroke="#222" strokeWidth="3" /><path d="M9 17l6-6" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>
      </button>
      <button aria-label="알림" className="grid h-[26px] w-6 place-items-center">
        <svg width="22" height="24" viewBox="0 0 22 24" fill="#222"><path d="M11 1c5 0 7 4 7 8v6l3 4H1l3-4V9c0-4 2-8 7-8z" /><circle cx="11" cy="21" r="3" /></svg>
      </button>
      <button aria-label="내 정보" className="grid h-[26px] w-6 place-items-center">
        <svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#222" /><circle cx="12" cy="9" r="4" fill="#fff" /><path d="M4.5 19c2-6 13-6 15 0-4 4-11 4-15 0z" fill="#fff" /></svg>
      </button>
    </div>
  )
}
