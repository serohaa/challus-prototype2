import { forwardRef, useState } from 'react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { BackButton } from '@/components/common'
import { Badge } from '@/components/ui/badge'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { IMG } from '@/assets'
import { cn } from '@/lib/utils'
import { ddayText, fmtT, midnight, periodEnd } from '@/lib/challenge'

const Ib = forwardRef(({ className, ...p }, ref) => <button ref={ref} className={cn('grid h-11 w-11 flex-none place-items-center', className)} {...p} />)
Ib.displayName = 'Ib'

const CamIcon = () => (
  <svg width="26" height="22" viewBox="0 0 26 22" fill="#000" fillOpacity="0.15" aria-hidden>
    <path fillRule="evenodd" d="M8 0h10l2 4h4a2 2 0 012 2v14a2 2 0 01-2 2H2a2 2 0 01-2-2V6a2 2 0 012-2h4zM13 7a5 5 0 100 10 5 5 0 000-10z" />
  </svg>
)

const Poke = ({ img }) => (
  <div className="relative flex aspect-[269/265] w-full flex-col items-center justify-center gap-3 rounded-2xl bg-muted pt-3">
    <img src={IMG[img]} alt="" className="absolute left-2.5 top-2.5 h-5 w-5 rounded-full" />
    <img src={IMG.symPoke} alt="" className="w-[52px]" />
    <Button className="h-9 w-[78%] rounded-lg text-xs font-medium">친구 찌르기</Button>
  </div>
)

/**
 * 챌린지 상세 페이지 (UT2 · UT3 공통)
 * posts: 내가 올린 인증글 수에 따라 체크·순위·사진이 바뀐다
 * onNew: 빈 박스(카메라)를 눌렀을 때, onView(i): 올린 사진을 눌렀을 때
 */
export function DetailScreen({ room, posts = [], onBack, onEdit, onNew = () => {}, onView = () => {} }) {
  const today = midnight()
  const start = room.start
  const end = periodEnd(start, room.period)
  const left = Math.round((end - today) / 864e5)
  const dday = start > today ? '시작 전' : left > 0 ? 'D-' + left : left === 0 ? 'D-DAY' : '종료'
  const n = Math.max(1, +room.count || 1)
  const solo = room.members === 1
  const [sel, setSel] = useState(today) // 보고 있는 날짜 (처음엔 오늘)
  const [calOpen, setCalOpen] = useState(false)
  const addDays = (d, k) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + k)
  const days = [-3, -2, -1, 0, 1, 2, 3].map((k) => addDays(sel, k))
  const lastDay = end < today ? end : today // 인증 기록을 볼 수 있는 마지막 날 (미래는 기록이 없어요)
  const isToday = sel.getTime() === today.getTime()
  const done = isToday ? posts.length : 0
  // 인증 박스 목록: 아직 더 올릴 수 있으면 [빈 박스(카메라)] + 지금까지 올린 사진들
  const slides = isToday ? [...(posts.length < n ? [{ kind: 'new' }] : []), ...posts.map((p, i) => ({ kind: 'post', i }))] : []
  const [open, setOpen] = useState(false) // 챌린지 정보 박스 펼침
  const dot = (d) => `${String(d.getFullYear() % 100).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
  const countText = (room.countUnit === 'week' ? '주 ' : '매일 ') + n + '회'

  return (
    <section className="screen !px-0 !pt-0 !pb-10">
      <div className="relative h-[110px]">
        <BackButton onClick={onBack} />
        <button className="absolute left-1/2 top-[64px] h-[22px] -translate-x-1/2 whitespace-nowrap rounded-[11px] bg-muted px-3 text-[11px] text-[#666]">
          {room.name}{' '}
          <svg width="8" height="5" fill="none" stroke="#555" className="inline"><path d="M1 1l3 3 3-3" /></svg>
        </button>
        <div className="absolute right-3.5 top-[53px] flex">
        <Ib aria-label="채팅">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#222" strokeWidth="2" strokeLinejoin="round"><path d="M13 2a11 11 0 11-6 20l-5 2 2-5A11 11 0 0113 2z" /></svg>
        </Ib>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Ib aria-label="더보기">
              <svg width="22" height="4" fill="#222"><circle cx="2" cy="2" r="2" /><circle cx="11" cy="2" r="2" /><circle cx="20" cy="2" r="2" /></svg>
            </Ib>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="mr-3">
            <DropdownMenuItem>저장하기</DropdownMenuItem>
            <DropdownMenuItem onSelect={onEdit}>방 수정하기</DropdownMenuItem>
            <DropdownMenuItem>멤버 초대하기</DropdownMenuItem>
            <DropdownMenuItem>방 나가기</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        </div>
      </div>

      {/* 챌린지 정보 박스: 아래 화살표를 누르면 기간·횟수·시간이 펼쳐져요 */}
      <div className="bg-primary px-7 pt-5 text-primary-foreground">
        <div className="flex items-center justify-between text-xs text-[#a8a8a8]">
          <span>{start > today ? '시작 전 챌린지' : left < 0 ? '종료된 챌린지' : '진행중 챌린지'}</span>
          <button onClick={onEdit} className="flex items-center gap-1" aria-label="챌린지 수정">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M16 3l5 5L8 21H3v-5z" /></svg>
            수정
          </button>
        </div>
        <strong className="mt-2.5 block text-[22px] font-medium leading-[1.3]">{room.goal}</strong>
        {/* 접혀 있을 때만 D-day·시간 한 줄 요약. 펼치면 같은 정보가 아래 목록에 나와서 숨겨요 */}
        <div className={cn('grid transition-[grid-template-rows] duration-300', open ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]')}>
          <div className="overflow-hidden">
            <div className="mt-3 flex items-center gap-3 text-[13px] font-medium">
              <span>{dday}</span>
              {room.startT && <><i className="h-3 w-px bg-[#666]" /><span>{fmtT(room.startT)} - {fmtT(room.endT)}</span></>}
            </div>
          </div>
        </div>
        <div className={cn('grid transition-[grid-template-rows] duration-300', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
          <div className="overflow-hidden">
            <div className="mt-6 border-t border-[#555] pt-6 text-[13px]">
              {[
                ['챌린지 기간', <span className="flex items-center gap-2.5"><b className="font-medium text-white">{dday}</b><i className="h-3 w-px bg-[#666]" />{dot(start)} ~ {dot(end)}</span>, <><rect x="2" y="4" width="20" height="18" rx="3" fill="currentColor" /><rect x="6" y="1" width="3" height="6" rx="1.5" fill="currentColor" /><rect x="15" y="1" width="3" height="6" rx="1.5" fill="currentColor" /><rect x="2" y="9" width="20" height="2" fill="#222" /></>],
                ['인증 횟수', countText, <><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M7.5 12.5l3 3 6-6.5" stroke="#222" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>],
                ['인증 시간', room.startT ? `${fmtT(room.startT)} ~ ${fmtT(room.endT)}` : '설정 안 함', <><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M12 6.5V12l3.5 2" stroke="#222" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>],
              ].map(([k, val, icon]) => (
                <div key={k} className="mb-4 flex items-center justify-between last:mb-1">
                  <span className="flex items-center gap-2.5 font-medium">
                    <svg width="18" height="18" viewBox="0 0 24 24">{icon}</svg>
                    {k}
                  </span>
                  <span className="text-[#e6e6e6]">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? '챌린지 정보 접기' : '챌린지 정보 펼치기'} className="mx-auto grid h-9 w-14 place-items-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={cn('transition-transform duration-300', open && 'rotate-180')}><path d="m6 9 6 6 6-6" /></svg>
        </button>
      </div>

      <div className="flex items-center justify-between pb-2.5 pl-[42px] pr-[35px] pt-5 font-medium">
        <span>{sel.getFullYear() + '.' + String(sel.getMonth() + 1).padStart(2, '0')}</span>
        <Popover open={calOpen} onOpenChange={setCalOpen}>
          <PopoverTrigger asChild>
            <button aria-label="캘린더">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#000" strokeWidth="2"><rect x="1" y="3" width="16" height="14" rx="2" /><path d="M1 7h16M5 0v4M13 0v4" /></svg>
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-auto">
            {/* 챌린지 시작 전·오늘 이후 날짜는 회색으로 막아요 */}
            <Calendar mode="single" selected={sel} onSelect={(d) => { if (d) { setSel(d); setCalOpen(false) } }} disabled={[{ before: start }, { after: lastDay }]} defaultMonth={sel} />
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex items-center justify-between px-[18px]">
        <button aria-label="이전" className={cn('w-5 text-[22px]', addDays(sel, -1) < start && 'text-border')} disabled={addDays(sel, -1) < start} onClick={() => setSel(addDays(sel, -1))}>‹</button>
        <div className="flex flex-1 justify-around">
          {days.map((x, i) => {
            const picked = i === 3
            // 오늘까지는 검은 글씨(확인 가능), 미래·시작 전은 회색
            const off = x > lastDay || x < start
            return (
              <button key={i} disabled={off} onClick={() => setSel(x)} className={cn('h-[38px] w-[38px] rounded-[5px] font-medium', picked && 'bg-primary text-primary-foreground', !picked && off && 'text-border')}>
                {x.getDate()}
              </button>
            )
          })}
        </div>
        <button aria-label="다음" className={cn('w-5 text-[22px]', addDays(sel, 1) > lastDay && 'text-border')} disabled={addDays(sel, 1) > lastDay} onClick={() => setSel(addDays(sel, 1))}>›</button>
      </div>

      {/* 인증 박스(정사각형): 빈 박스를 누르면 카메라, 올린 사진을 누르면 크게 보기. 여러 장이면 옆으로 넘겨요 */}
      <div className="mt-5 flex snap-x snap-mandatory scroll-pl-[39px] gap-[10px] overflow-x-auto px-[39px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.length === 0 && (
          <div className="grid aspect-square w-full flex-none place-items-center rounded-[26px] bg-muted text-xs text-muted-foreground">
            {isToday ? '' : '인증 기록이 없어요'}
          </div>
        )}
        {slides.map((sl) =>
          sl.kind === 'new' ? (
            <button key="new" onClick={onNew} aria-label="인증하기" className="grid aspect-square w-full flex-none snap-start place-items-center rounded-[26px] bg-[#f4f4f4]">
              <CamIcon />
            </button>
          ) : (
            <button key={'p' + sl.i} onClick={() => onView(sl.i)} aria-label={`올린 인증 사진 ${sl.i + 1}`} className="aspect-square w-full flex-none snap-start overflow-hidden rounded-[26px] bg-muted">
              <img src={IMG.thumb} alt="올린 인증 사진" className="pointer-events-none h-full w-full object-cover" />
            </button>
          )
        )}
      </div>
      {/* 인증 횟수만큼 체크: 인증한 만큼 검게 채워져요 */}
      <div className="mb-[33px] mt-3 flex flex-wrap justify-center gap-x-5 gap-y-3 px-[39px]">
        {Array.from({ length: n }, (_, i) => (
          <svg key={i} width="16" height="16">
            <circle cx="8" cy="8" r="8" fill={i < done ? '#222' : '#ddd'} />
            <path d="M4.5 8.2l2.4 2.4 4.6-4.8" stroke="#fff" strokeWidth="2" fill="none" />
          </svg>
        ))}
      </div>

      {!solo && (
        <div className="grid grid-cols-2 gap-x-1 gap-y-[9px] px-[39px]">
          <Poke img="dino" />
          <Poke img="dog" />
        </div>
      )}

      <h2 className="mx-[38px] mb-3 mt-8 text-[13px]">챌린지 현황</h2>
      <div className="mx-7 rounded-[26px] bg-muted px-[18px] pb-5 pt-[19px]">
        <p className="flex items-center gap-3">
          <Badge className="rounded-[11px] px-2.5 py-[3px] text-[10px] font-normal">{room.penalty.trim() ? '벌칙' : '보상'}</Badge>
          <span><b>{room.penalty.trim() || room.reward.trim()}</b> 의 유력 후보</span>
        </p>
        <p className="py-8 pb-3.5 text-center text-muted-foreground">아직 후보가 없어요</p>
      </div>
      <ul className="list-none px-7 pt-7">
        <Rank img="me" name="챌러" tag="방장" count={posts.length} />
        {!solo && <Rank img="dino" name="이둘리" count={0} />}
        {!solo && <Rank img="dog" name="또또" count={0} />}
      </ul>

    </section>
  )
}

const Rank = ({ img, name, tag, count }) => (
  <li className="flex h-[43px] items-center gap-2">
    <img src={IMG[img]} alt="" className="h-7 w-7 rounded-full" />
    {name}
    {tag && <i className="rounded-lg bg-border px-[5px] py-px text-[10px] not-italic text-muted-foreground">{tag}</i>}
    <span className="ml-auto text-[#555]">{count}</span>
  </li>
)
