const H = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))
const M = ['00', '15', '30', '45']
export default function TimePicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [h, m] = value ? value.split(':') : ['', '']
  return (
    <div className="time">
      <div className="clock" aria-live="polite">{h || '--'}<em>:</em>{m || '--'}</div>
      <div className="grid6" role="group" aria-label="Hora">{H.map(x => <button key={x} className={x === h ? 'day sel' : 'day'} onClick={() => onChange(`${x}:${m || '00'}`)}>{x}</button>)}</div>
      <div className="grid4" role="group" aria-label="Minutos">{M.map(x => <button key={x} className={x === m ? 'day sel' : 'day'} onClick={() => onChange(`${h || '20'}:${x}`)}>{x}</button>)}</div>
    </div>
  )
}
