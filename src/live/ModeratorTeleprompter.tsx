import { ChevronLeft, ChevronRight, Clock, Maximize2, Minus, Pause, Pencil, Play, Plus, RotateCcw, X } from 'lucide-react'
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { ScreenId } from './eventConfig'
import { DEFAULT_NOTES, type NoteDef, type NoteGroup } from './speeches'
import { applyDefaultNotes, hasPreviousNotes, loadNotes, restorePreviousNotes, saveNotes } from './sync'

const GOLD = '#e7a23b'
const SIZE_KEY = 'nutriome-live:prompt-size-v3'
const SPEED_KEY = 'nutriome-live:prompt-speed'
const MIN_SIZE = 24
const MAX_SIZE = 60
const DEFAULT_SIZE = 36

const CUES: Record<string, { label: string; color: string; bg: string }> = {
  sourire: { label: 'Sourire', color: '#5a3a08', bg: '#f2c26f' },
  pause: { label: 'Pause', color: '#06243a', bg: '#9ad7ff' },
  caméra: { label: 'Regarder la caméra', color: '#06301a', bg: '#b6f0c9' },
  camera: { label: 'Regarder la caméra', color: '#06301a', bg: '#b6f0c9' },
  chat: { label: 'Regarder le chat', color: '#3a2a00', bg: '#ffe08a' },
  'regarder le chat': { label: 'Regarder le chat', color: '#3a2a00', bg: '#ffe08a' },
  'regarder la caméra': { label: 'Regarder la caméra', color: '#06301a', bg: '#b6f0c9' },
  parole: { label: 'Donner la parole', color: '#2a1030', bg: '#e4c4ff' },
  'donner la parole': { label: 'Donner la parole', color: '#2a1030', bg: '#e4c4ff' },
  remercier: { label: 'Remercier', color: '#3a1808', bg: '#ffc6a8' },
  respirer: { label: 'Respirer', color: '#1a1040', bg: '#d9c8ff' },
}

const GROUPS: [NoteGroup, string][] = [
  ['screen', 'Discours par écran'],
  ['live', 'Modération en direct'],
  ['backup', 'Notes de secours'],
  ['questions', 'Discussion scientifique'],
]

const LIVE_CHIPS = [
  ['live-welcome', 'Nouveaux arrivants'],
  ['live-invite', 'Inviter à intervenir'],
  ['live-chat-q', 'Question du chat'],
  ['live-floor', 'Donner la parole'],
  ['live-ask-amin', 'Solliciter Dr Amin'],
  ['live-valorize', 'Valoriser'],
  ['live-relaunch', 'Relancer'],
  ['live-silence', 'Silence'],
  ['live-last', 'Dernière question'],
  ['live-thanks-amin', 'Remercier Dr Amin'],
] as const

/** Words per minute for a calm spoken delivery */
const WPM = 130

export function readingTime(text: string) {
  const words = text
    .replace(/\[[^\]]+\]/g, ' ')
    .replace(/\*\*/g, '')
    .replace(/^\s*\(.*\)\s*$/gm, ' ')
    .split(/\s+/)
    .filter(Boolean).length
  const sec = Math.max(5, Math.round((words / WPM) * 60))
  return sec < 60 ? `≈ ${sec} s` : `≈ ${Math.floor(sec / 60)} min ${String(sec % 60).padStart(2, '0')}`
}

function normalizeCue(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFC')
    .replace(/^regarder la cam[eé]ra$/, 'caméra')
    .replace(/^regarder le chat$/, 'chat')
    .replace(/^donner la parole$/, 'parole')
}

function cueKeys(inner: string): string[] {
  return inner
    .split(/\s*[—–−]\s*|\s+et\s+/i)
    .map(normalizeCue)
    .filter(Boolean)
}

function CueBadge({ cue }: { cue: string }) {
  const meta = CUES[cue] ?? { label: cue, color: '#1a1a1a', bg: '#d0d0d0' }
  return (
    <span
      role="note"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontSize: 13,
        fontWeight: 800,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        verticalAlign: 'middle',
        margin: '0 6px 6px 0',
        padding: '5px 11px',
        borderRadius: 999,
        background: meta.bg,
        color: meta.color,
      }}
    >
      {meta.label}
    </span>
  )
}

function renderLine(line: string, key: number): ReactNode {
  const trimmed = line.trim()
  if (!trimmed) return <div key={key} style={{ height: '0.55em' }} />

  const cueOnly = /^(\[[^\]]+\]\s*)+$/.test(trimmed)
  if (cueOnly) {
    const keys = [...trimmed.matchAll(/\[([^\]]+)\]/g)].flatMap((m) => cueKeys(m[1]))
    return (
      <div key={key} style={{ display: 'flex', flexWrap: 'wrap', gap: 0, margin: '0.35em 0 0.9em' }}>
        {keys.map((c, i) => (
          <CueBadge key={`${c}-${i}`} cue={c} />
        ))}
      </div>
    )
  }

  const parts: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\])/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push(<Fragment key={i++}>{line.slice(last, m.index)}</Fragment>)
    const tok = m[0]
    if (tok.startsWith('**')) {
      parts.push(
        <mark key={i++} style={{ background: 'rgb(231 162 59 / 0.28)', color: '#ffe9c2', borderRadius: 4, padding: '0 4px', fontWeight: 650 }}>
          {tok.slice(2, -2)}
        </mark>,
      )
    } else {
      cueKeys(tok.slice(1, -1)).forEach((c) => parts.push(<CueBadge key={i++} cue={c} />))
    }
    last = m.index + tok.length
  }
  if (last < line.length) parts.push(<Fragment key={i++}>{line.slice(last)}</Fragment>)
  const isAside = trimmed.startsWith('(')
  return (
    <p
      key={key}
      style={{
        minHeight: '0.4em',
        margin: '0 0 0.85em',
        maxWidth: '38em',
        color: isAside ? 'rgb(255 255 255 / 0.48)' : undefined,
        fontStyle: isAside ? 'italic' : undefined,
        fontSize: isAside ? '0.78em' : undefined,
      }}
    >
      {parts}
    </p>
  )
}

function neighbors(notes: NoteDef[], id: string) {
  const i = notes.findIndex((n) => n.id === id)
  const note = notes[i]
  const pool = notes.filter((n) => n.group === note.group)
  const j = pool.findIndex((n) => n.id === id)
  return {
    prev: pool[(j - 1 + pool.length) % pool.length],
    next: pool[(j + 1) % pool.length],
  }
}

/** ModeratorTeleprompter — discours privés, visibles uniquement dans /admin (jamais diffusés). */
export function ModeratorTeleprompter({ screen, screenLabel, presenting = false }: { screen: ScreenId; screenLabel?: string; presenting?: boolean }) {
  const [notes, setNotes] = useState<NoteDef[]>(loadNotes)
  const [follow, setFollow] = useState(true)
  const [manual, setManual] = useState<string | null>(null)
  const [size, setSize] = useState(() => {
    const raw = localStorage.getItem(SIZE_KEY)
    const n = raw == null || raw === '' ? Number.NaN : Number(raw)
    return Number.isFinite(n) && n >= MIN_SIZE ? Math.min(MAX_SIZE, n) : DEFAULT_SIZE
  })
  const [editing, setEditing] = useState(false)
  const [scrolling, setScrolling] = useState(false)
  const [speed, setSpeed] = useState(() => Number(localStorage.getItem(SPEED_KEY)) || 28)
  const [focus, setFocus] = useState(false)
  const [canRestore, setCanRestore] = useState(hasPreviousNotes)
  const box = useRef<HTMLDivElement>(null)

  const followed = presenting ? notes.find((n) => n.id === 'presentation') : notes.find((n) => n.screen === screen)
  const note = (follow ? followed : undefined) ?? notes.find((n) => n.id === manual) ?? followed ?? notes[0]
  const { prev, next } = neighbors(notes, note.id)

  useEffect(() => {
    localStorage.setItem(SIZE_KEY, String(size))
    localStorage.setItem(SPEED_KEY, String(speed))
  }, [size, speed])

  useEffect(() => {
    if (!scrolling || editing) return
    let raf = 0
    let last = performance.now()
    const tick = (t: number) => {
      const el = box.current
      if (el) {
        el.scrollTop += ((t - last) / 1000) * speed
        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) setScrolling(false)
      }
      last = t
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [scrolling, editing, speed])

  useEffect(() => {
    if (box.current) box.current.scrollTop = 0
    setScrolling(false)
  }, [note.id, focus])

  const pick = useCallback((id: string) => {
    setManual(id)
    setFollow(false)
    setScrolling(false)
    setEditing(false)
  }, [])

  const goNote = useCallback(
    (id: string) => {
      setManual(id)
      setFollow(false)
      setScrolling(false)
    },
    [],
  )

  // Lecture immersive : flèches = discours, Espace = défiler, Échap = quitter. Ne touche jamais /live.
  useEffect(() => {
    if (!focus) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFocus(false)
      } else if (e.key === 'ArrowRight') {
        goNote(next.id)
      } else if (e.key === 'ArrowLeft') {
        goNote(prev.id)
      } else if (e.key === ' ') {
        setScrolling((v) => !v)
      } else {
        return
      }
      e.preventDefault()
      e.stopImmediatePropagation()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [focus, goNote, next.id, prev.id])

  const setText = (text: string) => {
    const nextNotes = notes.map((n) => (n.id === note.id ? { ...n, text } : n))
    setNotes(nextNotes)
    saveNotes(nextNotes)
  }
  const reset = () => {
    const def = DEFAULT_NOTES.find((n) => n.id === note.id)
    if (def) setText(def.text)
  }
  const resetAll = () => {
    if (!window.confirm('Remplacer tous les discours par les textes d’origine de cette édition ? Vos textes actuels seront mis de côté.')) return
    setNotes(applyDefaultNotes(notes))
    setCanRestore(hasPreviousNotes())
    setEditing(false)
  }
  const restorePrev = () => {
    const restored = restorePreviousNotes()
    if (restored) {
      setNotes(restored)
      setEditing(false)
    }
  }

  const clampSize = (n: number) => Math.min(MAX_SIZE, Math.max(MIN_SIZE, n))
  const iconBtn = 'inline-flex items-center justify-center gap-1 rounded-lg bg-white/[0.07] px-2 py-1.5 text-[12.5px] font-semibold hover:bg-white/[0.14]'

  const body = (immersive: boolean) => (
    <div ref={box} style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: immersive ? '10vh 11vw 30vh' : '18px 20px 28vh' }}>
      <div
        style={{
          fontSize: size,
          lineHeight: 1.72,
          color: '#fff',
          textAlign: 'left',
          fontWeight: 450,
          letterSpacing: '0.01em',
        }}
      >
        {note.text.split('\n').map(renderLine)}
      </div>
    </div>
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}>
      <div style={{ padding: 12, borderBottom: '1px solid rgb(255 255 255 / 0.1)', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <select
          value={note.id}
          onChange={(e) => pick(e.target.value)}
          className="w-full rounded-lg border border-white/15 bg-[#0b2219] px-3 py-2.5 text-[15px] font-semibold text-white"
          aria-label="Discours affiché"
        >
          {GROUPS.map(([g, label]) => (
            <optgroup key={g} label={label}>
              {notes
                .filter((n) => n.group === g)
                .map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.label}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <label className="flex items-center gap-1.5 text-[12.5px] text-white/70">
          <input type="checkbox" checked={follow} onChange={(e) => setFollow(e.target.checked)} className="accent-[#e7a23b]" />
          Suivre l’écran{screenLabel ? ` (${screenLabel})` : ''}
        </label>
        {!follow && (
          <p className="text-[11.5px] leading-snug text-[#f2c26f]/90">Mode indépendant — l’écran /live n’est pas modifié.</p>
        )}
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">Modération en direct</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {LIVE_CHIPS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => pick(id)}
              className="rounded-full px-2.5 py-1 text-[11.5px] font-semibold"
              style={{
                background: note.id === id ? GOLD : 'rgb(231 162 59 / 0.18)',
                color: note.id === id ? '#2a1a03' : '#f6e3bd',
                border: '1px solid rgb(231 162 59 / 0.35)',
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {notes
            .filter((n) => n.group === 'backup' || n.group === 'questions')
            .map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => pick(n.id)}
                className="rounded-full px-2.5 py-1 text-[11.5px] font-semibold"
                style={{
                  background: n.id === note.id ? GOLD : n.group === 'questions' ? 'rgb(31 122 82 / 0.45)' : 'rgb(122 31 31 / 0.45)',
                  color: n.id === note.id ? '#2a1a03' : '#fff',
                }}
              >
                {n.label}
              </button>
            ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, padding: '8px 12px', borderBottom: '1px solid rgb(255 255 255 / 0.1)' }}>
        <span className="inline-flex items-center gap-1 text-[12.5px] text-white/70" title="Temps de lecture estimé">
          <Clock className="size-3.5" /> {readingTime(note.text)}
        </span>
        <span style={{ marginLeft: 'auto' }} />
        <button type="button" aria-label="Réduire le texte" onClick={() => setSize((s) => clampSize(s - 2))} className={iconBtn}>
          <Minus className="size-3.5" />
        </button>
        <span className="w-7 text-center text-[12.5px] tabular-nums">{size}</span>
        <button type="button" aria-label="Agrandir le texte" onClick={() => setSize((s) => clampSize(s + 2))} className={iconBtn}>
          <Plus className="size-3.5" />
        </button>
        <button type="button" onClick={() => setScrolling((v) => !v)} disabled={editing} className={iconBtn} style={scrolling ? { background: GOLD, color: '#2a1a03' } : undefined}>
          {scrolling ? <Pause className="size-3.5" /> : <Play className="size-3.5" />} {scrolling ? 'Pause' : 'Défiler'}
        </button>
        <input
          type="range"
          min={8}
          max={90}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          aria-label="Vitesse de défilement"
          className="w-16 accent-[#e7a23b]"
        />
        <button
          type="button"
          onClick={() => {
            setEditing((v) => !v)
            setScrolling(false)
          }}
          className={iconBtn}
          style={editing ? { background: GOLD, color: '#2a1a03' } : undefined}
        >
          <Pencil className="size-3.5" /> {editing ? 'OK' : 'Modifier'}
        </button>
        {editing && (
          <button type="button" onClick={reset} title="Texte d’origine de ce discours" className={iconBtn}>
            <RotateCcw className="size-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            setEditing(false)
            setFocus(true)
          }}
          className={iconBtn}
          title="Mode lecture sans distraction (Échap pour quitter)"
        >
          <Maximize2 className="size-3.5" /> Lecture
        </button>
      </div>

      {editing ? (
        <>
          <textarea
            value={note.text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-0 flex-1 resize-none bg-[#0b2219] p-4 leading-relaxed text-white outline-none"
            style={{ fontSize: Math.min(size, 22), lineHeight: 1.65 }}
          />
          <p className="px-3 py-2 text-[11.5px] text-white/50">
            **texte** = phrase importante · [sourire] [pause] [caméra] [chat] [parole] = indications (non lues)
          </p>
        </>
      ) : (
        body(false)
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '8px 12px 12px', borderTop: '1px solid rgb(255 255 255 / 0.08)' }}>
        <button type="button" onClick={resetAll} className={`${iconBtn} text-white/80`}>
          Appliquer les nouveaux discours
        </button>
        {canRestore && (
          <button type="button" onClick={restorePrev} className={`${iconBtn} text-white/80`}>
            Restaurer les textes précédents
          </button>
        )}
      </div>

      {focus && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 60, background: '#040d09', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 28px', color: 'rgb(255 255 255 / 0.55)', fontSize: 14 }}>
            <button type="button" onClick={() => goNote(prev.id)} className={iconBtn} aria-label={`Discours précédent : ${prev.label}`} style={{ opacity: 0.75 }}>
              <ChevronLeft className="size-4" />
            </button>
            <span style={{ color: GOLD, fontWeight: 700, fontSize: 16 }}>{note.label}</span>
            <span className="whitespace-nowrap">{readingTime(note.text)}</span>
            <button type="button" onClick={() => goNote(next.id)} className={iconBtn} aria-label={`Discours suivant : ${next.label}`} style={{ opacity: 0.75 }}>
              <ChevronRight className="size-4" />
            </button>
            <span style={{ marginLeft: 'auto' }} />
            <button type="button" onClick={() => setSize((s) => clampSize(s - 2))} className={iconBtn} aria-label="Réduire le texte">
              <Minus className="size-4" />
            </button>
            <span className="w-7 text-center text-[13px] tabular-nums text-white/70">{size}</span>
            <button type="button" onClick={() => setSize((s) => clampSize(s + 2))} className={iconBtn} aria-label="Agrandir le texte">
              <Plus className="size-4" />
            </button>
            <button type="button" onClick={() => setScrolling((v) => !v)} className={iconBtn} style={scrolling ? { background: GOLD, color: '#2a1a03' } : undefined}>
              {scrolling ? <Pause className="size-4" /> : <Play className="size-4" />} {scrolling ? 'Pause' : 'Défiler'}
            </button>
            <input type="range" min={8} max={90} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} aria-label="Vitesse de défilement" className="w-20 accent-[#e7a23b]" />
            <button type="button" onClick={() => setFocus(false)} className={iconBtn} aria-label="Fermer (Échap)">
              <X className="size-4" /> Fermer
            </button>
          </div>
          {body(true)}
        </div>
      )}
    </div>
  )
}
