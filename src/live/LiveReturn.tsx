import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { LIVE_WINDOW_FLAG, useLiveSync, type DeckCommand } from './sync'

export interface DeckPos {
  index: number
  total: number
  title: string
}

const KEYS: Record<DeckCommand, string> = { next: 'ArrowRight', prev: 'ArrowLeft', first: 'Home' }

function Listener({ position }: { position: DeckPos | null }) {
  const { state, deckCmd, reportDeck } = useLiveSync('presentation')
  const navigate = useNavigate()
  const latest = useRef(position)

  useEffect(() => {
    latest.current = position
  }, [position])

  useEffect(() => {
    if (state.view === 'live') navigate('/live')
  }, [state.view, navigate])

  // Régie → deck: replay the command as the keyboard shortcut the deck already understands
  useEffect(() => {
    if (deckCmd) window.dispatchEvent(new KeyboardEvent('keydown', { key: KEYS[deckCmd.cmd], bubbles: true }))
  }, [deckCmd])

  // Deck → régie: on every slide change, and periodically so a régie opened later catches up
  useEffect(() => {
    if (position) reportDeck(position)
  }, [position, reportDeck])
  useEffect(() => {
    const t = window.setInterval(() => latest.current && reportDeck(latest.current), 2000)
    return () => window.clearInterval(t)
  }, [reportDeck])

  return null
}

/** Mounted on /presentation: only active in the projection window opened from /live, so the régie can bring it back and drive the slides. */
export function LiveReturn({ position = null }: { position?: DeckPos | null }) {
  let active = false
  try {
    active = sessionStorage.getItem(LIVE_WINDOW_FLAG) === '1'
  } catch {
    active = false
  }
  return active ? <Listener position={position} /> : null
}
