import { useState } from 'react'
import type { Data } from './types'
import { fmtDate, toDate } from './lib/maps'
import Progress from './components/Progress'
import Calendar from './components/Calendar'
import TimePicker from './components/TimePicker'
import PlaceSearch from './components/PlaceSearch'
import RouteMap from './components/RouteMap'
import Confirm from './components/Confirm'
const LAST = 5
export default function App() {
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [d, setD] = useState<Data>({ date: '', time: '', place: null })
  const timeOk = !!d.time && !!d.date && toDate(d.date, d.time).getTime() > Date.now()
  const can = [true, !!d.date, timeOk, !!d.place, true, true][step]
  const go = (n: number) => { setDir(n > step ? 1 : -1); setStep(n) }
  const screens = [
    { q: 'BORA NUM DATE?', h: '“Acho que nossa conexão merece um estudo de caso presencial.”', next: 'INICIAR PERCURSO', body: <svg className="draw" viewBox="0 0 300 80" aria-hidden><path d="M5 60 H100 L130 25 H220 L250 60 H295" /><circle cx="295" cy="60" r="8" /></svg> },
    { q: 'Quando você está disponível para perder a noção do tempo?', h: 'Escolha uma data. A logística fica por nossa conta.', body: <Calendar value={d.date} onChange={v => setD({ ...d, date: v })} /> },
    { q: 'A que horas começa nossa operação ferroviária?', h: 'Prometo tentar não perder o horário. Não posso garantir o resto.', body: <><TimePicker value={d.time} onChange={v => setD({ ...d, time: v })} />{d.time && !timeOk && <p className="err" role="alert">Esse horário já passou. Trens não voltam no tempo.</p>}</> },
    { q: 'Onde vamos nos encontrar para fingir que estamos interessados apenas na geografia?', h: 'Bar, café, restaurante, parque. Só em São Paulo, por favor.', next: 'CALCULAR AS ROTAS', body: <PlaceSearch value={d.place} onChange={p => setD({ ...d, place: p })} /> },
    { q: 'DOIS PONTOS DE ORIGEM. UM DESTINO.', h: 'Calculando a distância entre você e uma excelente decisão. Não importa quantas baldeações sejam necessárias.', wide: true, body: <RouteMap data={d} /> },
    { q: 'CONFIRMA ESSE EMBARQUE, GOSTOSO.', h: 'Você já escolheu o destino. Agora só falta confirmar se vai mesmo sair comigo.', body: <Confirm data={d} /> },
  ]
  const s = screens[step]
  return (
    <main className="app">
      <header><b>ROUTE TO ROMANCE</b><span>{step === 0 ? 'LINHA 00 / TERMINAL' : `ESTAÇÃO ${String(step).padStart(2, '0')} / ${String(LAST).padStart(2, '0')}`}</span></header>
      <Progress step={step} total={LAST + 1} go={go} />
      <section key={step} className={`screen ${dir > 0 ? 'fwd' : 'back'}${s.wide ? ' wide' : ''}`}>
        <h1 className={step === 0 ? 'hero' : ''}>{s.q}</h1>
        <p className="hint">{s.h}</p>
        {step >= 1 && step <= 3 && d.date && step > 1 && <p className="tag">{fmtDate(d.date)}{d.time && ` · ${d.time}`}</p>}
        <div className="body">{s.body}</div>
      </section>
      <footer>
        {step > 0 && <button className="btn ghost" onClick={() => go(step - 1)}>← VOLTAR</button>}
        {step < LAST && <button className="btn" disabled={!can} onClick={() => go(step + 1)}>{s.next || 'AVANÇAR →'}</button>}
      </footer>
    </main>
  )
}
