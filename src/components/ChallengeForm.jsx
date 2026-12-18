import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { CountSheet } from '@/components/CountSheet'
import { TimeSheet } from '@/components/TimeSheet'
import { BigButton, BackButton, CloseX, Logo, BIG_SM } from '@/components/common'
import { cn } from '@/lib/utils'
import { fmtDate, fmtT, midnight, periodEnd } from '@/lib/challenge'

export const EMPTY_FORM = { name: '', goal: '', start: undefined, period: undefined, count: '', countUnit: '', startT: '', endT: '', penalty: '', reward: '' }

const RECS = ['밥 먹고 바로 설거지하기', '매일 30분씩 산책하기', '아침에 일어나서 스트레칭하기', '물 1리터 마시기', '일어나서 바로 이불 개기']
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

const Group = ({ children }) => <div className="mb-[31px]">{children}</div>
const Lab = ({ req, htmlFor, children, className }) => (
  <Label htmlFor={htmlFor} className={cn('mb-[9px] block text-xs', req && "after:ml-1 after:font-normal after:text-[#e53935] after:content-['*']", className)}>
    {children}
  </Label>
)
const Sub = ({ children }) => <small className="mb-[5px] block text-[9px] text-[#555]">{children}</small>

const CalIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="#ddd">
    <rect y="2" width="16" height="14" rx="2" />
    <path d="M3 0h2v4H3zM11 0h2v4h-2z" />
  </svg>
)
const ClockIcon = () => (
  <svg width="16" height="16">
    <circle cx="8" cy="8" r="8" fill="#ddd" />
    <path d="M8 4v4l3 2" stroke="#fff" fill="none" strokeWidth="1.5" />
  </svg>
)

/**
 * 챌린지 만들기(create) / 수정(edit) 폼.
 * edit 모드: 시작일자 수정 불가, 추천 목표 셔플 없음, 이미 지난 기간은 선택 불가
 */
export function ChallengeForm({ mode, initial = EMPTY_FORM, onSubmit, onBack }) {
  const edit = mode === 'edit'
  const [v, setV] = useState(initial)
  const set = (k, val) => setV((p) => ({ ...p, [k]: val }))
  const [dateOpen, setDateOpen] = useState(false)
  const [endOpen, setEndOpen] = useState(false)
  const [countSheet, setCountSheet] = useState(false)
  const [timeSheet, setTimeSheet] = useState(null) // { k:'start'|'end', after? }
  const [missing, setMissing] = useState(null) // 'start' | 'end'
  const lastRec = useState({ i: -1 })[0]

  const today = midnight()
  const valid = v.name.trim() && v.goal.trim() && v.start && v.period && (v.penalty.trim() || v.reward.trim())
  const endMin = v.start && v.start > today ? v.start : today

  const shuffle = () => {
    let i
    do { i = Math.floor(Math.random() * RECS.length) } while (i === lastRec.i)
    lastRec.i = i
    set('goal', RECS[i])
  }

  const pickDate = (d) => {
    if (!d) return
    setV((p) => ({ ...p, start: d, period: p.period?.type === 'custom' && p.period.end < d ? undefined : p.period }))
    setDateOpen(false)
  }
  // 종료일 = 직접 고른 날짜 (수정 화면의 기존 '2주일' 같은 값은 날짜로 환산해서 보여줘요)
  const endDate = !v.period ? undefined : v.period.type === 'custom' ? v.period.end : v.start && periodEnd(v.start, v.period)
  const unit = v.countUnit || (v.count ? 'day' : '')

  const submit = () => {
    if (!v.startT === !v.endT) return onSubmit(v)
    setMissing(v.startT ? 'end' : 'start')
  }
  const missLabel = { start: '시작 시간', end: '종료 시간' }
  const have = missing === 'start' ? 'end' : 'start'

  const setT = (k, val) => set(k === 'start' ? 'startT' : 'endT', val)
  const openTime = (k, after) => setTimeSheet({ k, after })
  const timeVal = (k) => (k === 'start' ? v.startT : v.endT)

  return (
    <section className="screen" onScroll={undefined}>
      <div className={cn('relative -mx-[25px] pt-[63px]', edit ? 'h-[110px]' : 'h-[130px]')}>
        <BackButton onClick={onBack} />
        {!edit && <Logo />}
      </div>

      <Group>
        <Lab req htmlFor="name">그룹 이름</Lab>
        <div className="field">
          <Input id="name" maxLength={20} placeholder="내용을 입력하세요" autoComplete="off" value={v.name} onChange={(e) => set('name', e.target.value)} />
        </div>
      </Group>

      <Group>
        <Lab req htmlFor="goal">챌린지 목표</Lab>
        <div className="field">
          <Input id="goal" maxLength={30} placeholder="매일 영양제 챙겨먹기" autoComplete="off" value={v.goal} onChange={(e) => set('goal', e.target.value)} />
          {!edit && (
            <button className="shuffle -mr-[11px] grid h-11 w-11 flex-none place-items-center" aria-label="추천 목표 섞기" onClick={shuffle}>
              <svg width="22" height="18" viewBox="0 0 22 18" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 4h4l8 10h5M2 14h4l8-10h5M16 1l3 3-3 3M16 11l3 3-3 3" />
              </svg>
            </button>
          )}
        </div>
      </Group>

      <Group>
        <Lab req className="mb-[9px]">챌린지 기간</Lab>
        <div className="grid grid-cols-2 gap-x-[30px]">
          <div>
            <Sub>시작일자</Sub>
            <Popover open={dateOpen} onOpenChange={setDateOpen}>
              <PopoverTrigger asChild>
                <button className="field" disabled={edit} aria-label={edit ? '시작일자 (수정할 수 없어요)' : '시작일자 선택'}>
                  <CalIcon />
                  <span className={cn('flex-1 text-right', !v.start ? 'text-muted-foreground' : edit && 'text-muted-foreground')}>
                    {v.start ? fmtDate(v.start) : '시작일자'}
                  </span>
                </button>
              </PopoverTrigger>
              <PopoverContent align="start" className="w-auto">
                {/* 오늘 이전 날짜는 회색으로 비활성화 */}
                <Calendar mode="single" selected={v.start} onSelect={pickDate} disabled={{ before: today }} defaultMonth={v.start || today} />
              </PopoverContent>
            </Popover>
          </div>
          <div>
            <Sub>종료일자</Sub>
            <Popover open={endOpen} onOpenChange={setEndOpen}>
              <PopoverTrigger asChild>
                <button className="field" aria-label="종료일자 선택">
                  <CalIcon />
                  <span className={cn('flex-1 text-right', !endDate && 'text-muted-foreground')}>{endDate ? fmtDate(endDate) : '종료일자'}</span>
                </button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-auto">
                {/* 시작일 이전(그리고 오늘 이전) 날짜는 회색으로 비활성화 */}
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={(d) => { if (d) { set('period', { type: 'custom', end: d }); setEndOpen(false) } }}
                  disabled={{ before: endMin }}
                  defaultMonth={endDate || endMin}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </Group>

      <Group>
        <Lab>인증 횟수</Lab>
        <button className="field" aria-label="인증 횟수 선택" onClick={() => setCountSheet(true)}>
          <span className={cn('flex-1 text-left', !v.count && 'text-muted-foreground')}>
            {v.count ? `${unit === 'week' ? '주' : '일'} ${v.count}회` : '인증 횟수 선택'}
          </span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </button>
      </Group>

      <Group>
        <Lab>인증 시간</Lab>
        <div className="relative grid grid-cols-2 gap-x-[30px]">
          {['start', 'end'].map((k) => (
            <button key={k} className="field" aria-label={k === 'start' ? '시작 시간 선택' : '종료 시간 선택'} onClick={() => openTime(k)}>
              <ClockIcon />
              <span className={cn('flex-1 text-right', !timeVal(k) && 'text-muted-foreground')}>{timeVal(k) ? fmtT(timeVal(k)) : '00:00'}</span>
            </button>
          ))}
          <span className="absolute bottom-[17px] left-1/2 -translate-x-1/2 text-muted-foreground">-</span>
        </div>
      </Group>

      <Group>
        <Lab req className="mb-1">벌칙 · 보상 설정</Lab>
        <Sub>꼴등 벌칙, 일등 보상 중 하나는 꼭 입력해 주세요</Sub>
        <div className="mt-2 space-y-[14px]">
          <div>
            <Lab htmlFor="penalty" className="mb-[7px] text-[11px] text-[#555]">꼴등 벌칙</Lab>
            <div className="field">
              <Input id="penalty" placeholder="예) 다음 모임에 카페 쏘기" autoComplete="off" value={v.penalty} onChange={(e) => set('penalty', e.target.value)} />
            </div>
          </div>
          <div>
            <Lab htmlFor="reward" className="mb-[7px] text-[11px] text-[#555]">일등 보상</Lab>
            <div className="field">
              <Input id="reward" placeholder="예) 친구들이 커피 사주기" autoComplete="off" value={v.reward} onChange={(e) => set('reward', e.target.value)} />
            </div>
          </div>
        </div>
      </Group>

      <BigButton disabled={!valid} onClick={submit}>{edit ? '수정하기' : '그룹 생성 및 초대'}</BigButton>

      <CountSheet
        open={countSheet}
        unit={unit}
        count={v.count}
        onClose={() => setCountSheet(false)}
        onClear={() => { setV((p) => ({ ...p, count: '', countUnit: '' })); setCountSheet(false) }}
        onOk={(u, n) => { setV((p) => ({ ...p, countUnit: u, count: n })); setCountSheet(false) }}
      />

      <TimeSheet
        open={!!timeSheet}
        title={timeSheet ? missLabel[timeSheet.k === 'start' ? 'start' : 'end'] : ''}
        value={timeSheet ? timeVal(timeSheet.k) : ''}
        defaultValue={timeSheet?.k === 'end' ? '09:00' : '07:00'}
        onClose={() => setTimeSheet(null)}
        onClear={() => { setT(timeSheet.k, ''); setTimeSheet(null) }}
        onOk={(val) => {
          const { k, after } = timeSheet
          setT(k, val)
          setTimeSheet(null)
          if (after) after(val)
        }}
      />

      {/* 시작/종료 시간 중 하나만 설정했을 때 확인 */}
      <Dialog open={!!missing} onOpenChange={(o) => !o && setMissing(null)}>
        <DialogContent>
          <CloseX onClick={() => setMissing(null)} />
          <DialogTitle className="[word-break:keep-all]">{missing && missLabel[missing]}이 비어 있어요</DialogTitle>
          <DialogDescription className="mb-[22px] mt-2.5">
            {missing && missLabel[have]}({missing && fmtT(missing === 'start' ? v.endT : v.startT)})만 설정했어요.
          </DialogDescription>
          <Button
            className={cn('mt-2 text-sm', BIG_SM)}
            onClick={() => {
              const k = missing
              setMissing(null)
              openTime(k, (val) => onSubmit({ ...v, [k === 'start' ? 'startT' : 'endT']: val }))
            }}
          >
            {missing && missLabel[missing]} 입력하기
          </Button>
          <Button variant="secondary" className={cn('mt-2 text-sm', BIG_SM)} onClick={() => { setMissing(null); onSubmit({ ...v, startT: '', endT: '' }) }}>
            {edit ? '인증 시간 없이 수정하기' : '인증 시간 없이 만들기'}
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  )
}
