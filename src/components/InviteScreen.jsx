import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { BigButton, BIG, Logo } from '@/components/common'
import { cn } from '@/lib/utils'
import { TOAST_CLASS } from '@/lib/toast'

/** 챌린지를 만든 직후 보이는 초대코드 페이지 */
export function InviteScreen({ name, code = 'A1357', onCopy, onRoom, onHome }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const h = setTimeout(() => setCopied(false), 2200)
    return () => clearTimeout(h)
  }, [copied])
  return (
    <section className="screen flex flex-col !pb-[30px]">
      <div className="flex flex-1 flex-col items-center justify-center pb-6 text-center">
        <Logo />
        <span className="mt-8 inline-block max-w-full break-words rounded-[13px] bg-border px-3 py-[5px] text-[11px]">{name}</span>
        <h1 className="mt-4 text-lg font-bold leading-[1.45] [word-break:keep-all]">챌린지가 개설되었어요!<br />친구들을 초대해 함께 진행해요</h1>
        <div className="mb-5 mt-9 flex justify-center gap-2.5">
          {[...code].map((c, i) => (
            <b key={i} className="grid h-[56px] w-11 place-items-center rounded-[10px] bg-muted text-[21px]">{c}</b>
          ))}
        </div>
        <div className="relative">
          <Button variant="secondary" className="h-11 rounded-[14px] px-6 text-[13px] font-medium" onClick={() => { setCopied(true); onCopy?.() }}>초대코드 복사</Button>
          {/* '초대코드 복사' 버튼 바로 아래에 뜨는 토스트 */}
          {copied && <output className={`${TOAST_CLASS} absolute left-1/2 top-full mt-3 -translate-x-1/2`}>초대코드가 복사되었어요</output>}
        </div>
      </div>
      <div className="grid gap-2.5">
        <BigButton onClick={onRoom}>챌린지 페이지로 가기</BigButton>
        <Button variant="secondary" className={cn(BIG)} onClick={onHome}>홈으로 돌아가기</Button>
      </div>
    </section>
  )
}
