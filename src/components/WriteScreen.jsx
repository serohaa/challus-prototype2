import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { IMG } from '@/assets'
import { BackButton, BigButton } from '@/components/common'

/** 인증글 작성(사진 + 설명글). 챌린지 시작 전이면 올리기 비활성화 */
export function WriteScreen({ initialMemo = '', editing, canUpload, startNote, onBack, onSubmit, onDownload }) {
  const [memo, setMemo] = useState(initialMemo)
  return (
    <section className="screen flex flex-col !px-[25px] !pb-[30px]">
      <div className="relative -mx-[25px] h-[110px] flex-none">
        <BackButton onClick={onBack} />
      </div>
      <div className="relative mx-auto my-[30px] w-[calc(100%-25px)] flex-none">
        <img src={IMG.shot} alt="촬영한 인증 사진" className="block w-full rounded-[18px]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] rounded-b-[18px] bg-gradient-to-t from-black/55 to-transparent" />
        <button aria-label="사진 저장" onClick={onDownload} className="absolute bottom-0 right-0 grid h-11 w-11 place-items-center">
          <svg className="drop-shadow-[0_1px_2px_rgba(0,0,0,.35)]" width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M8 1v10M4 7.5l4 4 4-4M2 16.5h12" />
          </svg>
        </button>
      </div>
      <Label htmlFor="memo" className="mb-[9px] block text-xs">설명글</Label>
      <div className="field mb-[30px] flex-none">
        <Input id="memo" maxLength={50} placeholder="내용을 입력하세요" autoComplete="off" value={memo} onChange={(e) => setMemo(e.target.value)} />
      </div>
      {!canUpload && <p className="mb-3 mt-auto text-center text-xs text-muted-foreground">{startNote}</p>}
      <BigButton className={canUpload ? 'mt-auto' : ''} disabled={!canUpload} onClick={() => onSubmit(memo.trim())}>
        {editing ? '수정하기' : '인증하기'}
      </BigButton>
    </section>
  )
}
