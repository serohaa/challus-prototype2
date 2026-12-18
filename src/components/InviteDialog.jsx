import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { BigButton, CloseX, Logo } from '@/components/common'

/** 친구 초대 모달 */
export function InviteDialog({ open, name, onClose, onCopy }) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogTitle className="sr-only">친구 초대</DialogTitle>
        <CloseX onClick={onClose} />
        <Logo />
        <span className="mt-7 inline-block max-w-full break-words rounded-[13px] bg-border px-3 py-[5px] text-[11px]">{name}</span>
        <p className="mb-[30px] mt-3.5 text-sm font-bold [word-break:keep-all]">친구들을 초대해 함께 챌린지를 진행해요!</p>
        <div className="mb-[37px] flex justify-center gap-2.5">
          {[...'A1357'].map((c, i) => (
            <b key={i} className="grid h-[50px] w-10 place-items-center rounded-[10px] bg-muted text-[19px]">{c}</b>
          ))}
        </div>
        <BigButton onClick={onCopy}>클립보드에 복사</BigButton>
      </DialogContent>
    </Dialog>
  )
}
