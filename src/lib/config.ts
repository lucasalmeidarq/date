export const ORIGINS = [
  { id: 'A', name: 'Paraisópolis, São Paulo', pos: { lat: -23.6226, lng: -46.7351 }, color: '#ff2e93' },
  { id: 'B', name: 'São Caetano do Sul, São Paulo', pos: { lat: -23.6229, lng: -46.5548 }, color: '#1f3cff' },
]
export const KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined
export const WPP = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '')
