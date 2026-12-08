import { useCallback, useState } from 'react'
import { Deck } from '../components/presentation/Deck'
import type { PresentationMode } from '../data/modes'
import { buildDeck } from '../data/presentation'
import { usePresentationMode } from '../hooks/usePresentationMode'
import { LiveReturn, type DeckPos } from '../live/LiveReturn'

export default function Presentation() {
  const build = useCallback((m: PresentationMode) => buildDeck(undefined, m), [])
  const { mode, slides, setMode } = usePresentationMode(build)
  const [position, setPosition] = useState<DeckPos | null>(null)
  return (
    <>
      <LiveReturn position={position} />
      <Deck slides={slides} modeSwitch={{ mode, onChange: setMode }} onPosition={setPosition} />
    </>
  )
}
