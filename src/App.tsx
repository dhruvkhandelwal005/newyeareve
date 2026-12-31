import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import confetti from 'canvas-confetti'
import {
  COLORS,
  COUNTDOWN_TARGET,
  DETAIL_WORDS,
  EMPTY_MESSAGE,
  EXAMPLE_RESOLUTIONS,
  GIBBERISH_MESSAGE,
  LEVELS,
  MAX_RESOLUTION_LENGTH,
  PRIVACY_NOTE,
  RESOLUTION_CATEGORIES,
  RESULT_INTRO,
  SHARE_ERROR_MESSAGE,
  SHARE_CARD_HEIGHT,
  SHARE_CARD_WIDTH,
  SITE_NAME,
  SITE_URL,
  UNUSUAL_WORDS,
  VISIT_NAMESPACE,
  VISIT_SESSION_KEY,
} from './constants'
import { rateResolution, type ResolutionScore } from './score'

interface Countdown {
  days: number
  hours: number
  minutes: number
  seconds: number
  finished: boolean
}

let visitRequest: Promise<number | null> | null = null

const getVisitCount = (): Promise<number | null> => {
  if (visitRequest) return visitRequest

  let isRepeatVisit = false
  try {
    isRepeatVisit = sessionStorage.getItem(VISIT_SESSION_KEY) === 'true'
    if (!isRepeatVisit) sessionStorage.setItem(VISIT_SESSION_KEY, 'true')
  } catch {
    isRepeatVisit = false
  }

  const action = isRepeatVisit ? 'get' : 'hit'
  visitRequest = fetch(`https://abacus.jasoncameron.dev/${action}/${VISIT_NAMESPACE}/visits`)
    .then((response) => {
      if (!response.ok) throw new Error(`Visit counter returned ${response.status}`)
      return response.json() as Promise<{ value: number }>
    })
    .then((data) => (Number.isFinite(data.value) ? data.value : null))
    .catch(() => null)
  return visitRequest
}

const getCountdown = (): Countdown => {
  const remaining = Math.max(0, COUNTDOWN_TARGET - Date.now())
  const secondsLeft = Math.floor(remaining / 1000)
  return {
    days: Math.floor(secondsLeft / 86400),
    hours: Math.floor((secondsLeft % 86400) / 3600),
    minutes: Math.floor((secondsLeft % 3600) / 60),
    seconds: secondsLeft % 60,
    finished: remaining === 0,
  }
}

const launchFireworks = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const duration = 1800
  const end = Date.now() + duration
  const colors = [COLORS.yellow, COLORS.pink, COLORS.white]
  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 62,
      origin: { x: 0 },
      colors,
      startVelocity: 48,
      ticks: 170,
    })
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 62,
      origin: { x: 1 },
      colors,
      startVelocity: 48,
      ticks: 170,
    })
    if (Date.now() < end) window.requestAnimationFrame(frame)
  }
  frame()
}

const launchPartyPoppers = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const colors = [COLORS.yellow, COLORS.pink, COLORS.white]
  confetti({
    particleCount: 90,
    spread: 72,
    startVelocity: 48,
    origin: { x: 0.08, y: 1 },
    angle: 60,
    colors,
    ticks: 220,
  })
  confetti({
    particleCount: 90,
    spread: 72,
    startVelocity: 48,
    origin: { x: 0.92, y: 1 },
    angle: 120,
    colors,
    ticks: 220,
  })
}

const wordTokens = (value: string) => value.toLowerCase().match(/[a-z0-9]+/g) ?? []

const isGibberish = (value: string): boolean => {
  const words = wordTokens(value)
  const letters = value.toLowerCase().match(/[a-z]/g) ?? []
  if (letters.length < 3 || words.length === 0) return true
  const vowelCount = letters.filter((letter) => 'aeiouy'.includes(letter)).length
  if (vowelCount === 0 || vowelCount / letters.length < 0.16) return true
  if (/(.)\1{3,}/.test(value.toLowerCase())) return true
  if (/^(?:asdf|qwer|zxcv|hjkl|qwerty|poiuy|lkjh|mnbv)+$/i.test(words.join(''))) return true

  const knownWords = [
    ...RESOLUTION_CATEGORIES.flatMap((category) => category.terms),
    ...UNUSUAL_WORDS,
    ...DETAIL_WORDS,
    'i', 'a', 'my', 'to', 'and', 'the', 'be', 'get', 'make', 'do', 'learn', 'try',
  ]
  const hasKnownWord = knownWords
    .some((term) => {
      const phrase = wordTokens(term)
      return phrase.length > 0 && words.some((_, index) => phrase.every((word, offset) => words[index + offset] === word))
    })
  return !hasKnownWord && words.length === 1 && letters.length < 6
}

const Mountain = ({ score, compact = false }: { score: number; compact?: boolean }) => {
  const [climber, setClimber] = useState({ x: 620, y: 350 })
  const progress = Math.max(0, Math.min(1, (score - 1) / 99))
  const target = { x: 620 - progress * 170, y: 350 - progress * 270 }

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setClimber(target))
    return () => window.cancelAnimationFrame(frame)
  }, [score])

  return (
    <svg
      className={`mountain-svg${compact ? ' mountain-svg--compact' : ''}`}
      viewBox="0 0 800 420"
      role="img"
      aria-label={`A climber at score ${score} on a mountain with Ground, Treehouse, Hilltop, Clouds, and Space levels`}
    >
      <path d="M35 365 250 145l82 92L445 55l320 310Z" fill="#FF4F81" stroke="#14123B" strokeWidth="9" strokeLinejoin="round" />
      <path d="m338 237 107-182 111 120-48-18-25 34-31-17-28 34-25-17-28 33-26-17Z" fill="#FFFFFF" stroke="#14123B" strokeWidth="7" strokeLinejoin="round" />
      <path d="m250 145 82 92-44-12-21 28-33-16-26 22-34-16-42 38Z" fill="#FFD23F" stroke="#14123B" strokeWidth="7" strokeLinejoin="round" />
      <path d="M44 366h710" fill="none" stroke="#14123B" strokeWidth="10" strokeLinecap="round" />
      <path d="M620 350 450 80" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="9 11" opacity=".85" />
      {LEVELS.map((level) => {
        const y = 350 - (level.score / 100) * 270
        const x = 620 - (level.score / 100) * 170
        return (
          <g key={level.name} className="mountain-level">
            <path d={`M${x - 12} ${y}h-70`} stroke="#14123B" strokeWidth="3" strokeDasharray="4 5" />
            <circle cx={x} cy={y} r="7" fill="#FFD23F" stroke="#14123B" strokeWidth="3" />
            <text x={x - 90} y={y - 7} textAnchor="end" className="mountain-label">{level.name}</text>
            {!compact && <text x={x - 90} y={y + 9} textAnchor="end" className="mountain-note">{level.note}</text>}
          </g>
        )
      })}
      <g
        className="climber"
        style={{ transform: `translate(${climber.x}px, ${climber.y}px)` }}
      >
        <circle cx="0" cy="-15" r="9" fill="#FFD23F" stroke="#14123B" strokeWidth="4" />
        <path d="M0-5v21m0-12-13 8m13-8 13 3m-13 9-10 15m10-15 12 12" fill="none" stroke="#14123B" strokeWidth="6" strokeLinecap="round" />
        <path d="m14-4 12 8-12 9Z" fill="#FFD23F" stroke="#14123B" strokeWidth="3" />
      </g>
      <path d="m620 38 5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1Z" fill="#FFD23F" stroke="#14123B" strokeWidth="3" />
      <circle cx="174" cy="85" r="5" fill="#FFFFFF" />
      <circle cx="700" cy="150" r="6" fill="#FFFFFF" />
    </svg>
  )
}

const drawShareCard = (result: ResolutionScore): Promise<Blob> => new Promise((resolve, reject) => {
  const canvas = document.createElement('canvas')
  canvas.width = SHARE_CARD_WIDTH
  canvas.height = SHARE_CARD_HEIGHT
  const context = canvas.getContext('2d')
  if (!context) {
    reject(new Error('Canvas is not available in this browser.'))
    return
  }

  context.fillStyle = COLORS.navy
  context.fillRect(0, 0, SHARE_CARD_WIDTH, SHARE_CARD_HEIGHT)
  context.fillStyle = COLORS.yellow
  context.beginPath()
  context.arc(940, 210, 88, 0, Math.PI * 2)
  context.fill()

  context.textAlign = 'center'
  context.fillStyle = COLORS.yellow
  context.font = '40px "Luckiest Guy", "Arial Black", sans-serif'
  context.fillText('MY 2027 RESOLUTION', SHARE_CARD_WIDTH / 2, 190)
  context.fillStyle = COLORS.white
  context.font = 'bold 76px "Luckiest Guy", "Arial Black", sans-serif'
  context.fillText('UNIQUENESS SCORE', SHARE_CARD_WIDTH / 2, 335)
  context.fillStyle = COLORS.yellow
  context.font = 'bold 250px "Luckiest Guy", "Arial Black", sans-serif'
  context.fillText(String(result.score), SHARE_CARD_WIDTH / 2, 610)
  context.fillStyle = COLORS.white
  context.font = 'bold 72px "Luckiest Guy", "Arial Black", sans-serif'
  context.fillText(result.title.toUpperCase(), SHARE_CARD_WIDTH / 2, 750)

  context.save()
  context.translate(80, 850)
  context.scale(1.15, 1.15)
  context.fillStyle = COLORS.pink
  context.strokeStyle = COLORS.white
  context.lineWidth = 9
  context.lineJoin = 'round'
  context.beginPath()
  context.moveTo(25, 700)
  context.lineTo(225, 280)
  context.lineTo(330, 410)
  context.lineTo(500, 110)
  context.lineTo(850, 700)
  context.closePath()
  context.fill()
  context.stroke()
  context.fillStyle = COLORS.white
  context.beginPath()
  context.moveTo(420, 250)
  context.lineTo(500, 110)
  context.lineTo(585, 255)
  context.lineTo(535, 237)
  context.lineTo(508, 264)
  context.lineTo(477, 240)
  context.closePath()
  context.fill()
  context.fillStyle = COLORS.yellow
  context.beginPath()
  context.arc(850 - result.score * 3.5, 700 - result.score * 5.9, 20, 0, Math.PI * 2)
  context.fill()
  context.restore()

  context.fillStyle = COLORS.white
  context.font = '42px Fredoka, Arial, sans-serif'
  context.fillText(window.location.host || SITE_URL, SHARE_CARD_WIDTH / 2, 1790)
  context.font = '36px Fredoka, Arial, sans-serif'
  context.fillStyle = COLORS.yellow
  context.fillText('How unique is your resolution?', SHARE_CARD_WIDTH / 2, 1850)
  canvas.toBlob((blob) => {
    if (blob) resolve(blob)
    else reject(new Error('Could not create the share image.'))
  }, 'image/png')
})

function App() {
  const [countdown, setCountdown] = useState(getCountdown)
  const [resolution, setResolution] = useState('')
  const [result, setResult] = useState<ResolutionScore | null>(null)
  const [message, setMessage] = useState('')
  const [visitCount, setVisitCount] = useState<number | null>(null)
  const [isSharing, setIsSharing] = useState(false)
  const [shareError, setShareError] = useState('')
  const newYearFireworks = useRef(false)

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    let active = true
    void getVisitCount().then((count) => {
      if (active) setVisitCount(count)
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (countdown.finished && !newYearFireworks.current) {
      newYearFireworks.current = true
      launchFireworks()
    }
  }, [countdown.finished])

  const submitResolution = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const clean = resolution.trim()
    if (!clean) {
      setMessage(EMPTY_MESSAGE)
      return
    }
    if (isGibberish(clean)) {
      setMessage(GIBBERISH_MESSAGE)
      return
    }
    setMessage('')
    setResult(rateResolution(clean))
    window.setTimeout(launchPartyPoppers, 80)
  }

  const startAnother = () => {
    setResolution('')
    setMessage('')
    setResult(null)
    document.getElementById('resolution-input')?.focus()
  }

  const shareResult = async () => {
    if (!result || isSharing) return
    setIsSharing(true)
    setShareError('')
    try {
      const blob = await drawShareCard(result)
      const file = new File([blob], 'my-2027-resolution.png', { type: 'image/png' })
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: SITE_NAME })
          return
        } catch (error) {
          if (error instanceof DOMException && error.name === 'AbortError') return
        }
      }
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'my-2027-resolution.png'
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    } catch {
      setShareError(SHARE_ERROR_MESSAGE)
    } finally {
      setIsSharing(false)
    }
  }

  return (
    <div className="page-shell">
      <div className="party-decoration" aria-hidden="true">
        <span className="balloon balloon--one" />
        <span className="balloon balloon--two" />
        <span className="balloon balloon--three" />
        <span className="twinkle twinkle--one">✦</span>
        <span className="twinkle twinkle--two">✦</span>
        <span className="twinkle twinkle--three">✧</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Resolution 2027 home">
          <span className="brand-star">✦</span> NEW YEAR, NEW YOU?
        </a>
        <span className="header-year">2027 <span aria-hidden="true">🎉</span></span>
      </header>

      <main id="top">
        <section className={`countdown-card${countdown.finished ? ' countdown-card--done' : ''}`} aria-live={countdown.finished ? 'polite' : 'off'}>
          {countdown.finished ? (
            <>
              <p className="eyebrow">THE CLOCK STRUCK MIDNIGHT!</p>
              <h1 className="new-year-message">HAPPY NEW YEAR 2027!</h1>
              <p className="countdown-caption">A fresh year, a fresh resolution, the same you (but with confetti).</p>
            </>
          ) : (
            <>
              <p className="eyebrow">THE NEW YEAR IS ALMOST HERE</p>
              <div className="countdown" aria-label={`${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds remaining`}>
                <CountdownUnit value={countdown.days} label="DAYS" />
                <span className="countdown-colon">:</span>
                <CountdownUnit value={countdown.hours} label="HOURS" />
                <span className="countdown-colon">:</span>
                <CountdownUnit value={countdown.minutes} label="MINS" />
                <span className="countdown-colon">:</span>
                <CountdownUnit value={countdown.seconds} label="SECS" />
              </div>
              <p className="countdown-caption">until 1 Jan 2027, in your local time</p>
            </>
          )}
        </section>

        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">THE ANNUAL AMBITION AUDIT</p>
            <h1>How unique is your <span>2027 resolution?</span></h1>
            <p className="hero-description">Tell us your big plan. We’ll tell you if it’s a rare unicorn or January’s most popular hobby.</p>
          </div>

          <div className="resolution-card">
            <div className="card-topline">
              <span className="card-badge">YOUR TURN</span>
              <span className="card-sparkle" aria-hidden="true">✦</span>
            </div>
            <form onSubmit={submitResolution} noValidate>
              <label htmlFor="resolution-input">What are you resolving to do in 2027?</label>
              <textarea
                id="resolution-input"
                maxLength={MAX_RESOLUTION_LENGTH}
                placeholder="e.g. Finally learn to juggle while answering emails..."
                value={resolution}
                onChange={(event) => {
                  setResolution(event.target.value)
                  if (message) setMessage('')
                }}
                aria-describedby="resolution-count resolution-feedback"
              />
              <div className="input-meta">
                <span id="resolution-feedback" className={`form-message${message ? ' form-message--visible' : ''}`} role="status">{message}</span>
                <span id="resolution-count" className="character-count">{resolution.length}/{MAX_RESOLUTION_LENGTH}</span>
              </div>
              <div className="examples">
                <span className="examples-label">NEED A NUDGE?</span>
                <div className="example-chips">
                  {EXAMPLE_RESOLUTIONS.map((example) => (
                    <button className="example-chip" type="button" key={example} onClick={() => {
                      setResolution(example)
                      setMessage('')
                      document.getElementById('resolution-input')?.focus()
                    }}>
                      {example}
                    </button>
                  ))}
                </div>
              </div>
              <button className="button button--primary submit-button" type="submit">
                Rate my resolution <span aria-hidden="true">→</span>
              </button>
            </form>
            <div className="privacy-microcopy"><span aria-hidden="true">🔒</span> Your resolution stays right here in your browser.</div>
          </div>
        </section>

        {result && (
          <section className="result-section" aria-live="polite" aria-label="Your resolution score">
            <div className="result-heading">
              <p className="eyebrow">{RESULT_INTRO}</p>
              <h2>{result.title}</h2>
              <p className="score-intro">Your 2027 resolution scored...</p>
            </div>
            <div className="result-card">
              <div className="score-side">
                <div className="score-stamp">
                  <span className="score-number">{result.score}</span>
                  <span className="score-label">OUT OF 100</span>
                </div>
                <div className="mountain-wrap">
                  <Mountain score={result.score} />
                </div>
                <p className="mountain-caption">Your ambition, at its current altitude.</p>
              </div>

              <div className="result-details">
                <div className="stats-list">
                  <ScoreBar label="Uniqueness" value={result.score} tone="pink" />
                  <ScoreBar label="Difficulty" value={result.difficulty} tone="yellow" />
                  <ScoreBar label="Surviving February" value={result.februaryChance} tone="blue" />
                </div>
                <div className="roast-card">
                  <span className="roast-icon" aria-hidden="true">💬</span>
                  <p>{result.roast}</p>
                </div>
                <div className="result-actions">
                  <button className="button button--primary" type="button" onClick={startAnother}>Try another <span aria-hidden="true">↻</span></button>
                  <button className="button button--secondary" type="button" onClick={() => void shareResult()} disabled={isSharing}>
                    {isSharing ? 'Making your card...' : 'Share my result'} <span aria-hidden="true">↗</span>
                  </button>
                </div>
                <p className="share-note" role="status">{shareError || 'Your resolution never appears on the share card.'}</p>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-visits" aria-live="polite">{visitCount !== null && <>👀 <strong>{visitCount.toLocaleString()}</strong> visits</>}</div>
        <p>{PRIVACY_NOTE}</p>
        <span className="footer-confetti" aria-hidden="true">✦</span>
      </footer>
    </div>
  )
}

const CountdownUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="countdown-unit">
    <span className="countdown-value">{String(value).padStart(2, '0')}</span>
    <span className="countdown-label">{label}</span>
  </div>
)

const ScoreBar = ({ label, value, tone }: { label: string; value: number; tone: 'pink' | 'yellow' | 'blue' }) => (
  <div className="score-bar-row">
    <div className="score-bar-heading">
      <span>{label}</span>
      <strong>{value}%</strong>
    </div>
    <div className="score-bar-track" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <span className={`score-bar-fill score-bar-fill--${tone}`} style={{ '--bar-value': `${value}%` } as CSSProperties} />
    </div>
  </div>
)

export default App
