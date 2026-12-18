import { useRef } from 'react'
import { IMG } from '@/assets'
import { cn } from '@/lib/utils'

const Ico = ({ d }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d={d} /></svg>
)

/** 내가 올린 인증글 보기: 위쪽 삭제·수정·다운로드, 왼쪽 위 업로드 시간, 말풍선 설명글, 바깥을 누르면 닫힘 */
export function PostViewer({ posts, index, onIndex, onClose, onDelete, onEdit, onDownload }) {
  const down = useRef(null)
  const p = posts[index]
  if (!p) return null
  const closeOnSelf = (e) => e.target === e.currentTarget && onClose()
  return (
    <div role="dialog" aria-modal="true" aria-label="내 인증글" onClick={closeOnSelf}
      className="absolute inset-0 z-[40] flex flex-col justify-center bg-black/50 backdrop-blur-[4px]">
      <div className="flex gap-px self-end px-1.5 pb-1" onClick={closeOnSelf}>
        <button aria-label="삭제" onClick={onDelete} className="grid h-11 w-11 place-items-center">
          <Ico d="M9 2h6l1 2h4a1 1 0 010 2H4a1 1 0 010-2h4zM5 8h14l-1 12a2 2 0 01-2 2H8a2 2 0 01-2-2zm4 3v8h2v-8zm4 0v8h2v-8z" />
        </button>
        <button aria-label="수정" onClick={onEdit} className="grid h-11 w-11 place-items-center">
          <Ico d="M3 17.2V21h3.8L18 9.8 14.2 6zM20.7 7a1 1 0 000-1.4l-2.3-2.3a1 1 0 00-1.4 0l-1.8 1.8L19 8.8z" />
        </button>
        <button aria-label="다운로드" onClick={onDownload} className="grid h-11 w-11 place-items-center">
          <Ico d="M10.5 3h3v8h4L12 17l-5.5-6h4zM5 19h14v2.5H5z" />
        </button>
      </div>
      <div
        className="relative aspect-square max-h-[calc(100%-140px)] min-h-0 w-full flex-[0_1_auto] select-none [touch-action:pan-y]"
        onPointerDown={(e) => (down.current = e.clientX)}
        onPointerUp={(e) => {
          if (down.current === null) return
          const d = e.clientX - down.current
          down.current = null
          if (Math.abs(d) < 40) return
          onIndex(Math.max(0, Math.min(posts.length - 1, index + (d < 0 ? 1 : -1))))
        }}
      >
        <img src={IMG.thumb} alt="내가 올린 인증 사진" className="pointer-events-none block h-full w-full object-cover" />
        <time className="absolute left-3.5 top-[11px] text-[13px] font-bold text-white [text-shadow:0_1px_4px_rgba(0,0,0,.5)]">{p.time}</time>
        {p.memo && (
          <p className="absolute bottom-[18px] right-[17px] max-w-[78%] rounded-[20px_0_20px_20px] bg-white/60 px-[15px] py-[11px] text-right text-[12.5px] leading-normal backdrop-blur-[10px] [overflow-wrap:anywhere] [word-break:keep-all]">
            {p.memo}
          </p>
        )}
      </div>
      <div className="flex h-[34px] justify-center" onClick={closeOnSelf}>
        {posts.length > 1 &&
          posts.map((_, i) => (
            <button key={i} aria-label={`${i + 1}번째 인증글`} aria-current={i === index} onClick={() => onIndex(i)} className="grid h-[34px] w-[18px] place-items-center">
              <span className={cn('h-[7px] w-[7px] rounded-full', i === index ? 'bg-white' : 'bg-white/50')} />
            </button>
          ))}
      </div>
    </div>
  )
}
