import { useState } from 'react'
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export default function Calendar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const today = iso(new Date())
  const [m, setM] = useState(() => { const d = value ? new Date(value + 'T12:00') : new Date(); return new Date(d.getFullYear(), d.getMonth(), 1) })
  const first = m.getDay(), days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate()
  const canPrev = iso(new Date(m.getFullYear(), m.getMonth(), 0)) >= today
  return (
    <div className="cal">
      <div className="calh">
        <button disabled={!canPrev} onClick={() => setM(new Date(m.getFullYear(), m.getMonth() - 1, 1))} aria-label="Mês anterior">←</button>
        <b>{m.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</b>
        <button onClick={() => setM(new Date(m.getFullYear(), m.getMonth() + 1, 1))} aria-label="Próximo mês">→</button>
      </div>
      <div className="grid7">{['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => <span key={i} className="dow">{d}</span>)}
        {Array.from({ length: first }, (_, i) => <span key={'e' + i} />)}
        {Array.from({ length: days }, (_, i) => {
          const v = iso(new Date(m.getFullYear(), m.getMonth(), i + 1))
          return <button key={v} disabled={v < today} className={v === value ? 'day sel' : 'day'} onClick={() => onChange(v)}>{i + 1}</button>
        })}
      </div>
    </div>
  )
}
