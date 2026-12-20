import { useEffect, useRef, useState } from 'react'
import { loadMaps } from '../lib/maps'
import type { Place } from '../types'
export default function PlaceSearch({ value, onChange }: { value: Place | null; onChange: (p: Place) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const [err, setErr] = useState('')
  useEffect(() => {
    let el: any, dead = false
    loadMaps().then(async () => {
      const { PlaceAutocompleteElement } = await window.google.maps.importLibrary('places')
      if (dead || !box.current) return
      el = new PlaceAutocompleteElement({ includedRegionCodes: ['br'], locationBias: { center: { lat: -23.5505, lng: -46.6333 }, radius: 30000 } })
      el.addEventListener('gmp-select', async (e: any) => {
        try {
          const pl = e.placePrediction.toPlace()
          await pl.fetchFields({ fields: ['displayName', 'formattedAddress', 'location'] })
          onChange({ name: pl.displayName, address: pl.formattedAddress, lat: pl.location.lat(), lng: pl.location.lng() })
        } catch { setErr('Não consegui carregar esse lugar. Tente outro.') }
      })
      box.current.appendChild(el)
    }).catch(e => setErr(e.message))
    return () => { dead = true; el?.remove() }
  }, [])
  return (
    <div>
      <div ref={box} className="ac" />
      {err && <p className="err" role="alert">{err}</p>}
      {value && <p className="picked"><b>{value.name}</b><br />{value.address}<br /><small>{value.lat.toFixed(5)}, {value.lng.toFixed(5)}</small></p>}
    </div>
  )
}
