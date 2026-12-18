import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { toast } from '@/lib/toast'
import { AppFrame } from '@/lib/container'
import { Toaster } from '@/lib/toast'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { IMG } from '@/assets'
import { ChallengeForm } from '@/components/ChallengeForm'
import { InviteDialog } from '@/components/InviteDialog'
import { DetailScreen } from '@/components/DetailScreen'
import { CameraScreen } from '@/components/CameraScreen'
import { WriteScreen } from '@/components/WriteScreen'
import { PostViewer } from '@/components/PostViewer'
import { HomeHeader } from '@/components/HomeHeader'
import { BigButton, DDay, BIG_SM } from '@/components/common'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ddayText, midnight, startNoticeDate, two } from '@/lib/challenge'

/** UT3 · 챌린지 인증 (홈 → 촬영 → 인증글 → 인증글 보기·수정·삭제) */
const MAIN_ID = 'main'
const dayShift = (n) => {
  const t = midnight()
  return new Date(t.getFullYear(), t.getMonth(), t.getDate() + n)
}
const mainRoom = () => ({
  id: MAIN_ID,
  name: '부지런즈',
  goal: '매일 영양제 챙겨먹기',
  start: dayShift(-10),
  period: { type: 'custom', end: dayShift(3) },
  count: '1',
  countUnit: 'day',
  startT: '08:00',
  endT: '13:00',
  penalty: '다음번 모임에 카페쏘기',
  reward: '',
  posts: [],
  members: 3,
  rank: '3명중 1등',
  ago: '20분 전',
})
const CamIcon = () => (
  <svg width="26" height="22" viewBox="0 0 26 22" fill="#000" fillOpacity="0.15" aria-hidden>
    <path fillRule="evenodd" d="M8 0h10l2 4h4a2 2 0 012 2v14a2 2 0 01-2 2H2a2 2 0 01-2-2V6a2 2 0 012-2h4zM13 7a5 5 0 100 10 5 5 0 000-10z" />
  </svg>
)

function App() {
  const [rooms, setRooms] = useState(() => [mainRoom()])
  const [curId, setCurId] = useState(MAIN_ID)
  const [screen, setScreen] = useState('home') // home | detail | form | newform | camera | write
  const [camFrom, setCamFrom] = useState('home')
  const [formKey, setFormKey] = useState(0)
  const [invite, setInvite] = useState(null)
  const [pick, setPick] = useState(false) // 새 인증글 올리기 / 상세보기 선택 시트
  const [notStarted, setNotStarted] = useState(false)
  const [delAsk, setDelAsk] = useState(false)
  const [viewer, setViewer] = useState({ open: false, index: 0, from: 'detail' })
  const [editing, setEditing] = useState(false)

  const room = rooms.find((r) => r.id === curId) || rooms[0]
  const main = rooms.find((r) => r.id === MAIN_ID)
  const posts = room.posts
  const today = midnight()
  const canPost = (r) => r.start <= today
  const limit = Math.max(1, +room.count || 1)
  const updateRoom = (id, fn) => setRooms((rs) => rs.map((r) => (r.id === id ? fn(r) : r)))

  const openRoom = (id) => { setCurId(id); setScreen('detail') }
  const newPost = (from, r = room) => {
    if (!canPost(r)) return setNotStarted(true)
    setCamFrom(from)
    setScreen('camera')
  }
  const view = (from) => setViewer({ open: true, index: posts.length - 1, from })
  const endEdit = () => { setEditing(false); setScreen(viewer.from); setViewer((v) => ({ ...v, open: true })) }

  const onHomeTile = (r) => {
    setCurId(r.id)
    if (!r.posts.length) return newPost('home', r)
    setPick(true)
  }

  const submitPost = (memo) => {
    if (editing) {
      updateRoom(room.id, (r) => ({ ...r, posts: r.posts.map((p, i) => (i === viewer.index ? { ...p, memo } : p)) }))
      endEdit()
      toast('수정이 완료되었어요')
      return
    }
    if (!canPost(room)) return
    const t = new Date()
    updateRoom(room.id, (r) => ({ ...r, posts: [...r.posts, { memo, time: two(t.getHours()) + ':' + two(t.getMinutes()) }] }))
    setScreen('home')
  }

  const deletePost = () => {
    updateRoom(room.id, (r) => ({ ...r, posts: r.posts.filter((_, i) => i !== viewer.index) }))
    setViewer((v) => ({ ...v, open: false, index: Math.max(0, v.index - 1) }))
    setDelAsk(false)
    toast('인증글이 삭제되었어요')
  }

  return (
    <AppFrame>
      {screen === 'home' && (
        <section className="screen flex flex-col !bg-[#f8f8f8] !p-0">
          <div className="flex-none bg-white px-[25px] pb-9">
            <HomeHeader />
            <div className="mt-[34px] flex flex-col items-center max-[760px]:mt-5">
              <span className="rounded-full bg-[#f2f2f2] px-2.5 py-1 text-[10px] text-[#555]">{main.name}</span>
              <p className="mb-3 mt-2.5 text-sm font-medium">{main.goal}</p>
              <button aria-label={main.goal + ' 인증하기'} onClick={() => onHomeTile(main)} className="grid h-[140px] w-[140px] place-items-center overflow-hidden rounded-2xl bg-black/10">
                {main.posts.length ? <img src={IMG.tile} alt="올린 인증 사진" className="h-full w-full object-cover" /> : <CamIcon />}
              </button>
              <div className="mt-2.5 flex gap-1.5">
                {Array.from({ length: Math.max(1, +main.count || 1) }, (_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                    <circle cx="7" cy="7" r="7" fill={i < main.posts.length || !main.posts.length ? '#222' : '#ddd'} />
                    <path d="M4 7.2l2 2 4-4.2" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-[1_0_auto] flex-col px-[31px] pb-[25px] pt-7">
            <h2 className="mx-0.5 mb-3.5 text-xs font-bold">챌린지 그룹</h2>
            <div className="flex flex-col">
              {rooms.map((r) => (
                <button key={r.id} onClick={() => openRoom(r.id)} className="mb-[15px] grid grid-cols-[1fr_auto] items-center gap-y-1.5 rounded-2xl bg-white py-4 pl-[27px] pr-6 pb-[18px] text-left shadow-[0_1px_6px_rgba(0,0,0,.04)]">
                  <span className="text-xs">{r.name} <small className="ml-1 text-[10px] text-muted-foreground">{r.posts.length > 0 ? '방금 전' : r.ago}{r.posts.length > 0 && <i className="ml-px inline-block h-[3px] w-[3px] -translate-y-1 rounded-full bg-red-500 align-top" />}</small></span>
                  <DDay>{ddayText(r)}</DDay>
                  <strong className="text-[15px]">{r.goal}</strong>
                  <em className="justify-self-end whitespace-nowrap text-xs font-bold not-italic">{r.rank || '1명 참여중'}</em>
                </button>
              ))}
            </div>
            <div className="-mx-2.5 mt-auto grid grid-cols-2 gap-[9px] pt-5">
              <BigButton className="h-[52px] rounded-xl text-xs" onClick={() => { setFormKey((k) => k + 1); setScreen('newform') }}>새 챌린지 만들기</BigButton>
              <BigButton className="h-[52px] rounded-xl text-xs">챌린지 참여하기</BigButton>
            </div>
          </div>
        </section>
      )}

      {screen === 'detail' && (
        <DetailScreen
          room={room}
          posts={posts}
          onBack={() => setScreen('home')}
          onEdit={() => { setFormKey((k) => k + 1); setScreen('form') }}
          onNew={() => newPost('detail')}
          onView={(i) => setViewer({ open: true, index: i, from: 'detail' })}
        />
      )}

      {screen === 'form' && (
        <ChallengeForm
          key={formKey}
          mode="edit"
          initial={room}
          onBack={() => setScreen('detail')}
          onSubmit={(v) => {
            updateRoom(room.id, (r) => ({ ...r, ...v, name: v.name.trim(), goal: v.goal.trim(), count: v.count || '1', countUnit: v.countUnit || 'day' }))
            setScreen('detail')
            toast('수정이 완료되었어요')
          }}
        />
      )}

      {screen === 'newform' && (
        <ChallengeForm
          key={formKey}
          mode="create"
          onBack={() => setScreen('home')}
          onSubmit={(v) => {
            const id = 'room' + Date.now()
            setRooms((rs) => [{ ...v, id, count: v.count || '1', countUnit: v.countUnit || 'day', posts: [], members: 1, rank: '1명 참여중', ago: '방금 전' }, ...rs])
            setInvite(v.name.trim())
          }}
        />
      )}

      {screen === 'camera' && <CameraScreen onBack={() => setScreen(camFrom)} onShoot={() => setScreen('write')} />}

      {screen === 'write' && (
        <WriteScreen
          key={editing ? 'edit' + viewer.index : 'new' + posts.length}
          initialMemo={editing ? posts[viewer.index]?.memo || '' : ''}
          editing={editing}
          canUpload={editing || canPost(room)}
          startNote={`챌린지가 시작되면 인증글을 올릴 수 있어요 (${startNoticeDate(room.start)} 시작)`}
          onBack={() => (editing ? endEdit() : setScreen('camera'))}
          onSubmit={submitPost}
          onDownload={() => toast('사진이 저장되었어요')}
        />
      )}

      {viewer.open && (
        <PostViewer
          posts={posts}
          index={Math.min(viewer.index, posts.length - 1)}
          onIndex={(i) => setViewer((v) => ({ ...v, index: i }))}
          onClose={() => setViewer((v) => ({ ...v, open: false }))}
          onDelete={() => setDelAsk(true)}
          onEdit={() => { setEditing(true); setViewer((v) => ({ ...v, open: false })); setScreen('write') }}
          onDownload={() => toast('사진이 저장되었어요')}
        />
      )}

      {/* 새 인증글 올리기 / 상세보기 선택 */}
      <Dialog open={pick} onOpenChange={setPick}>
        <DialogContent variant="sheet">
          <DialogTitle className="sr-only">{room.tile || room.goal}</DialogTitle>
          <BigButton className="h-14 rounded-2xl" disabled={room.posts.length >= limit} onClick={() => { setPick(false); newPost('home', room) }}>
            새 인증글 올리기
          </BigButton>
          <Button variant="secondary" className={cn('mt-2.5 h-14 rounded-2xl text-[15px]', 'w-full')} onClick={() => { setPick(false); view('home') }}>
            상세보기
          </Button>
        </DialogContent>
      </Dialog>

      {/* 인증글 삭제 확인 */}
      <Dialog open={delAsk} onOpenChange={setDelAsk}>
        <DialogContent>
          <DialogTitle className="mb-5">인증글을 삭제할까요?</DialogTitle>
          <Button className={cn('mt-2 text-sm', BIG_SM)} onClick={deletePost}>삭제하기</Button>
          <Button variant="secondary" className={cn('mt-2 text-sm', BIG_SM)} onClick={() => setDelAsk(false)}>취소</Button>
        </DialogContent>
      </Dialog>

      {/* 챌린지 시작 전에는 인증 불가 */}
      <Dialog open={notStarted} onOpenChange={setNotStarted}>
        <DialogContent>
          <DialogTitle>아직 인증할 수 없어요</DialogTitle>
          <DialogDescription className="mb-[22px] mt-2.5 whitespace-pre-line">
            {`챌린지가 아직 시작되지 않았어요.\n${startNoticeDate(room.start)}부터 인증할 수 있어요.`}
          </DialogDescription>
          <Button className={cn('mt-2 text-sm', BIG_SM)} onClick={() => setNotStarted(false)}>확인</Button>
        </DialogContent>
      </Dialog>

      <InviteDialog
        open={invite !== null}
        name={invite}
        onClose={() => { setInvite(null); setScreen('home') }}
        onCopy={() => { setInvite(null); setScreen('home'); toast('초대코드가 복사되었어요') }}
      />
      <Toaster />
    </AppFrame>
  )
}

createRoot(document.getElementById('root')).render(<App />)
