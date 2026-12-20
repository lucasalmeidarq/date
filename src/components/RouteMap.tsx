import { useEffect, useRef, useState } from 'react'
import { ORIGINS } from '../lib/config'
import { gmapsLink, loadMaps, toDate } from '../lib/maps'
import type { Data } from '../types'
type Res = { id: string; ok: boolean; dur?: string; steps?: { t: string; d: string }[]; err?: string }
export default function RouteMap({ data }: { data: Data }) {
  const ref = useRef<HTMLDivElement>(null)
  const [res, setRes] = useState<Res[]>([])
  const [fatal, setFatal] = useState('')
  const [busy, setBusy] = useState(true)
  useEffect(() => {
    let dead = false; const objs: any[] = []
    ;(async () => {
      try {
        await loadMaps()
        const g = window.google.maps, dest = data.place!
        const { Route } = await g.importLibrary('routes')
        const map = new g.Map(ref.current, { center: { lat: dest.lat, lng: dest.lng }, zoom: 11, disableDefaultUI: false, clickableIcons: true, gestureHandling: 'greedy' })
        const bounds = new g.LatLngBounds(); bounds.extend({ lat: dest.lat, lng: dest.lng })
        const dot = (pos: any, color: string, label: string) => objs.push(new g.Marker({ map, position: pos, label: { text: label, color: '#fff', fontWeight: '800' }, icon: { path: g.SymbolPath.CIRCLE, scale: 13, fillColor: color, fillOpacity: 1, strokeColor: '#fff', strokeWeight: 3 } }))
        dot({ lat: dest.lat, lng: dest.lng }, '#151515', '★')
        const out: Res[] = await Promise.all(ORIGINS.map(async o => {
          dot(o.pos, o.color, o.id); bounds.extend(o.pos)
          try {
            const { routes } = await Route.computeRoutes({ origin: o.pos, destination: { lat: dest.lat, lng: dest.lng }, travelMode: 'TRANSIT', departureTime: toDate(data.date, data.time), fields: ['path', 'legs', 'localizedValues'] })
            const r = routes?.[0]
            if (!r) return { id: o.id, ok: false, err: 'Nenhuma rota de transporte público encontrada para esse horário.' }
            const pls = r.createPolylines({ polylineOptions: { strokeColor: o.color, strokeWeight: 7, strokeOpacity: 0.95 } })
            pls.forEach((p: any) => { p.setMap(map); objs.push(p) })
            ;(r.path || []).forEach((pt: any) => bounds.extend({ lat: pt.lat, lng: pt.lng }))
            const steps = (r.legs?.[0]?.steps || []).map((s: any) => {
              const td = s.transitDetails, line = td?.transitLine
              const t = td ? `${line?.vehicle?.name || line?.vehicle?.type || 'Transporte'} ${line?.nameShort || line?.name || ''}`.trim() : 'A pé'
              const d = [s.instructions, td?.stopDetails?.departureStop?.name && `de ${td.stopDetails.departureStop.name}`, td?.stopDetails?.arrivalStop?.name && `até ${td.stopDetails.arrivalStop.name}`, s.localizedValues?.staticDuration?.text].filter(Boolean).join(' · ')
              return { t, d }
            })
            return { id: o.id, ok: true, dur: r.localizedValues?.duration?.text || r.localizedValues?.duration, steps }
          } catch (e: any) { return { id: o.id, ok: false, err: 'Não foi possível calcular: ' + (e?.message || 'erro da API de rotas.') } }
        }))
        if (dead) return
        map.fitBounds(bounds, 60); setRes(out)
      } catch (e: any) { if (!dead) setFatal(e.message) }
      finally { if (!dead) setBusy(false) }
    })()
    return () => { dead = true; objs.forEach(o => o.setMap?.(null)) }
  }, [])
  if (fatal) return <p className="err" role="alert">{fatal}</p>
  return (
    <div className="mapwrap">
      <div ref={ref} className="map" role="application" aria-label="Mapa com as duas rotas" />
      {busy && <p className="busy">Traçando linhas…</p>}
      <div className="panels">
        {ORIGINS.map(o => { const r = res.find(x => x.id === o.id); return (
          <section key={o.id} className="panel" style={{ borderColor: o.color }}>
            <h3><span className="badge" style={{ background: o.color }}>{o.id}</span> LINHA {o.id} — {o.name}</h3>
            {r?.ok && <p className="dur">{r.dur ? `Duração: ${r.dur}` : 'Duração não informada'}</p>}
            {r && !r.ok && <p className="err">{r.err}</p>}
            {r?.ok && !r.steps?.length && <p>A API não retornou etapas detalhadas.</p>}
            <ol>{r?.steps?.map((s, i) => <li key={i}><b>{s.t}</b> {s.d}</li>)}</ol>
            <a href={gmapsLink(o.pos, data.place!)} target="_blank" rel="noreferrer">Abrir no Google Maps ↗</a>
          </section>) })}
      </div>
    </div>
  )
}
