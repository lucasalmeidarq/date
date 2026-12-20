import { KEY } from './config'
declare global { interface Window { google: any; __gmReady?: () => void; gm_authFailure?: () => void } }
let p: Promise<void> | null = null
export function loadMaps(): Promise<void> {
  if (!KEY) return Promise.reject(new Error('Chave do Google Maps não configurada (VITE_GOOGLE_MAPS_API_KEY).'))
  if (!p) p = new Promise((res, rej) => {
    window.__gmReady = () => res()
    window.gm_authFailure = () => { p = null; rej(new Error('O Google recusou a chave de API. Verifique a chave e as restrições.')) }
    const s = document.createElement('script')
    s.src = `https://maps.googleapis.com/maps/api/js?key=${KEY}&v=weekly&loading=async&callback=__gmReady&language=pt-BR&region=BR`
    s.async = true
    s.onerror = () => { p = null; rej(new Error('Falha ao carregar o Google Maps.')) }
    document.head.appendChild(s)
  })
  return p
}
export const gmapsLink = (o: {lat:number;lng:number}, d: {lat:number;lng:number}) =>
  `https://www.google.com/maps/dir/?api=1&origin=${o.lat},${o.lng}&destination=${d.lat},${d.lng}&travelmode=transit`
export const fmtDate = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })
export const toDate = (d: string, t: string) => new Date(`${d}T${t}:00`)
