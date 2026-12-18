import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { AppFrame } from '@/lib/container'
import { Toaster } from '@/components/ui/sonner'
import { toast } from 'sonner'
import { ChallengeForm } from '@/components/ChallengeForm'
import { DetailScreen } from '@/components/DetailScreen'
import { midnight } from '@/lib/challenge'

/** UT2 · 챌린지 정보 인지 & 수정 */
const initialRoom = () => ({
  name: '부지런즈',
  goal: '매일 영양제 챙겨먹기',
  start: midnight(), // 오늘 시작
  period: { type: 'preset', key: '2주일' },
  count: '1',
  countUnit: 'day',
  startT: '08:00',
  endT: '13:00',
  penalty: '다음번 모임에 카페쏘기',
  reward: '',
  posts: [],
  members: 3,
})

function App() {
  const [room, setRoom] = useState(initialRoom)
  const [screen, setScreen] = useState('detail')
  const [formKey, setFormKey] = useState(0)

  return (
    <AppFrame>
      {screen === 'detail' && (
        <DetailScreen room={room} onBack={() => {}} onEdit={() => { setFormKey((k) => k + 1); setScreen('form') }} />
      )}
      {screen === 'form' && (
        <ChallengeForm
          key={formKey}
          mode="edit"
          initial={room}
          onBack={() => setScreen('detail')}
          onSubmit={(v) => {
            setRoom((r) => ({ ...r, ...v, name: v.name.trim(), goal: v.goal.trim(), count: v.count || '1', countUnit: v.countUnit || 'day' }))
            setScreen('detail')
            toast('수정이 완료되었어요')
          }}
        />
      )}
      <Toaster />
    </AppFrame>
  )
}

createRoot(document.getElementById('root')).render(<App />)
