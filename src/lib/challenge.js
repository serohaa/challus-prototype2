// 날짜·시간·기간 계산과 데이터 모양
export const two = (n) => String(n).padStart(2, '0')
export const midnight = () => {
  const t = new Date()
  return new Date(t.getFullYear(), t.getMonth(), t.getDate())
}
export const fmtDate = (d) => `${two(d.getFullYear() % 100)}-${two(d.getMonth() + 1)}-${two(d.getDate())}`
/** '13:00' -> '오후 1:00' */
export const fmtT = (v) => {
  const [h, m] = v.split(':').map(Number)
  return (h >= 12 ? '오후 ' : '오전 ') + (h % 12 || 12) + ':' + two(m)
}

export const PRESETS = ['일주일', '2주일', '3주일', '한달']
const DAYS = { 일주일: 7, '2주일': 14, '3주일': 21 }

/** 기간 = { type:'preset', key } 또는 { type:'custom', end:Date(직접 설정한 종료일) } */
export function periodEnd(start, p) {
  if (p.type === 'custom') return p.end
  if (p.key === '한달') return new Date(start.getFullYear(), start.getMonth() + 1, start.getDate() - 1)
  return new Date(start.getFullYear(), start.getMonth(), start.getDate() + DAYS[p.key] - 1)
}
export const periodLabel = (p) => (p.type === 'custom' ? fmtDate(p.end) + '까지' : p.key)

export function ddayText(r) {
  const today = midnight()
  if (r.start > today) return '시작 전'
  const left = Math.round((periodEnd(r.start, r.period) - today) / 864e5)
  return left > 0 ? 'D-' + left : left === 0 ? 'D-DAY' : '종료'
}

export const startNoticeDate = (d) => `${d.getMonth() + 1}월 ${d.getDate()}일`
