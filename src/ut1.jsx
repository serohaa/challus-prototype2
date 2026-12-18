import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { AppFrame } from '@/lib/container'
import { Toaster } from '@/components/ui/sonner'
import { IMG } from '@/assets'
import { toast } from 'sonner'
import { DetailScreen } from '@/components/DetailScreen'
import { ChallengeForm } from '@/components/ChallengeForm'
import { InviteScreen } from '@/components/InviteScreen'
import { HomeHeader } from '@/components/HomeHeader'
import { BigButton, DDay, Logo } from '@/components/common'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ddayText } from '@/lib/challenge'

/** UT1 · 챌린지 개설 & 친구 초대 */
function App() {
  const [screen, setScreen] = useState('home') // home | form | invite | room
  const [rooms, setRooms] = useState([])
  const [current, setCurrent] = useState(null) // 방금 만든 챌린지방
  const [formKey, setFormKey] = useState(0)

  const create = (v) => {
    const room = { ...v, name: v.name.trim(), goal: v.goal.trim(), count: v.count || '1', countUnit: v.countUnit || 'day', posts: [], members: 1, ago: '방금 전' }
    setRooms((r) => [room, ...r])
    setCurrent(room)
    setScreen('invite')
  }
  const has = rooms.length > 0

  return (
    <AppFrame>
      {screen === 'home' && (
        <section className="screen flex flex-col !pb-[57px]">
          <HomeHeader />
          {!has ? (
            /* 챌린지가 없을 때: 가운데 로고 심볼 + 안내 문구 */
            <div className="flex flex-1 flex-col items-center justify-center pb-10 text-center text-sm leading-[23px] text-[#666]">
              <img src={IMG.sym} alt="" className="mb-7 block w-[91px]" />
              <b className="font-bold text-[#555]">챌러 님</b>
              <span>새로운 챌린지를 만들어서</span>
              <span>친구들과 목표를 실천해 보세요!</span>
            </div>
          ) : (
            <div className="flex-1">
              <p className="mt-14 text-center text-[15px] font-medium leading-[25px]"><b>챌러</b> 님<br />친구들과 함께하는 챌린지로<br />매일매일 목표를 실천해 보세요!</p>
              <section className="mt-9">
                <h2 className="mx-0.5 mb-3 text-xs">챌린지 그룹</h2>
                {rooms.map((r, i) => (
                  <div key={i} className="mb-3 grid w-full grid-cols-[1fr_auto] items-center gap-y-1.5 rounded-2xl bg-[#f8f8f8] py-4 pl-[27px] pr-6 pb-[18px] text-left">
                    <span className="text-xs">{r.name}<small className="ml-1 text-[10px] text-muted-foreground">방금 전</small></span>
                    <DDay>{ddayText(r)}</DDay>
                    <strong className="text-[15px]">{r.goal}</strong>
                    <em className="justify-self-end whitespace-nowrap font-bold not-italic">1명 참여중</em>
                  </div>
                ))}
              </section>
            </div>
          )}
          <div className="grid gap-4">
            <Button className="h-[88px] flex-col gap-1.5 rounded-[28px] bg-[#6b6b6b] text-white hover:bg-[#6b6b6b]/90">
              <span className="text-[11px] font-normal">친구로부터 초대코드를 받았어요!</span>
              <span className="text-[15px] font-bold">챌린지 참여하기</span>
            </Button>
            <Button className="h-[88px] flex-col gap-1.5 rounded-[28px]" onClick={() => { setFormKey((k) => k + 1); setScreen('form') }}>
              <span className="text-[11px] font-normal">새 목표와 함께 챌린지를 시작할래요!</span>
              <span className="flex items-center gap-1 text-[15px] font-bold">새 챌린지 만들기 <Plus className="h-[18px] w-[18px]" strokeWidth={2.5} /></span>
            </Button>
          </div>
        </section>
      )}

      {screen === 'form' && <ChallengeForm key={formKey} mode="create" onBack={() => setScreen('home')} onSubmit={create} />}

      {/* 만든 직후: 초대코드 페이지 → 챌린지 페이지 / 홈 중에 선택 */}
      {screen === 'invite' && current && (
        <InviteScreen
          name={current.name}
          onCopy={() => toast('초대코드가 복사되었어요')}
          onRoom={() => setScreen('room')}
          onHome={() => setScreen('home')}
        />
      )}

      {screen === 'room' && current && <DetailScreen room={current} onBack={() => setScreen('home')} />}

      {/* 초대코드 페이지에서는 '초대코드 복사' 버튼 바로 아래에 토스트가 떠요 */}
      <Toaster {...(screen === 'invite' ? { position: 'top-center', offset: 478 } : {})} />
    </AppFrame>
  )
}

createRoot(document.getElementById('root')).render(<App />)
