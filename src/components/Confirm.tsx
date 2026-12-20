import { useState } from 'react'
import { WPP } from '../lib/config'
import { fmtDate } from '../lib/maps'
import type { Data } from '../types'
const NO = ['Trem perdido. Mas a linha continua aberta.', 'Segunda tentativa de perder o trem? Admiro a persistência.', 'Recusa registrada. O próximo trem sai quando você quiser.', 'Ok, ok. Tudo bem. Fica o convite de pé.']
export default function Confirm({ data }: { data: Data }) {
  const [ok, setOk] = useState(false), [n, setN] = useState(0), [copied, setCopied] = useState(false)
  const msg = `Embarque confirmado. Destino: ${data.place?.name}. Data: ${fmtDate(data.date)}. Horário: ${data.time}. Nos vemos na estação.`
  const copy = async () => { try { await navigator.clipboard.writeText(msg); setCopied(true) } catch { window.prompt('Copie a mensagem:', msg) } }
  if (ok) return (
    <div className="ticket">
      <h2>EMBARQUE CONFIRMADO</h2>
      <dl><dt>Destino</dt><dd>{data.place?.name}<br /><small>{data.place?.address}</small></dd><dt>Data</dt><dd>{fmtDate(data.date)}</dd><dt>Horário</dt><dd>{data.time}</dd></dl>
      <p className="msg">{msg}</p>
      {WPP ? <a className="btn" href={`https://wa.me/${WPP}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer">ENVIAR NO WHATSAPP</a> : <button className="btn" onClick={copy}>{copied ? 'COPIADO ✓' : 'COPIAR MENSAGEM'}</button>}
      <p className="joke">Nos vemos lá, lindo :-).</p>
    </div>)
  return (
    <div>
      <div className="row"><button className="btn" onClick={() => setOk(true)}>FECHOU. VAMOS NESSA.</button><button className="btn ghost" onClick={() => setN(n + 1)}>PERDER ESSE TREM</button></div>
      {n > 0 && <p className="joke" role="status">{NO[(n - 1) % NO.length]}</p>}
    </div>)
}
