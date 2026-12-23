import { useState } from 'react'
import './App.css'
import GiftLock from './GiftLock.jsx'
import BirthdayLoading from './BirthdayLoading.jsx'
import BirthdayWish from './BirthdayWish.jsx'

const trailPath =
  'M 35 148 C 92 169 143 147 204 130 C 238 121 260 121 280 136 C 292 145 305 148 307 138 C 309 127 294 121 284 112 C 268 96 269 70 281 60 C 295 49 313 65 317 94 C 320 66 336 50 350 59 C 369 71 362 101 350 121 C 341 137 324 153 312 157 C 305 159 302 151 311 143 C 323 132 336 126 349 128 C 389 129 425 158 470 151 C 512 146 540 132 585 136'

function App() {
  const [showGiftLock, setShowGiftLock] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [birthdayStage, setBirthdayStage] = useState('lock')

  if (showGiftLock) {
    if (birthdayStage === 'lock') {
      return <GiftLock onUnlock={() => setBirthdayStage('loading')} />
    }
    if (birthdayStage === 'loading') {
      return <BirthdayLoading onComplete={() => setBirthdayStage('wish')} />
    }
    return <BirthdayWish />
  }

  return (
    <main className="love-page">
      <div className="drawing-stage">
        <svg
          className="love-drawing"
          viewBox="0 0 620 280"
          role="img"
          aria-label="A red line draws a heart and finishes with a glowing dot"
        >
          <defs>
            <filter id="dot-glow" x="-300%" y="-300%" width="700%" height="700%">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
          </defs>
          <path
            id="love-trail"
            className="trail"
            d={trailPath}
            pathLength="1"
            onAnimationEnd={() => setShowGiftLock(true)}
          />
          <circle className="travel-dot" r="5" filter="url(#dot-glow)">
            <animateMotion dur="3s" fill="freeze">
              <mpath href="#love-trail" />
            </animateMotion>
          </circle>
          <circle className="static-dot" cx="585" cy="136" r="4" />
        </svg>
      </div>
    </main>
  )
}

export default App
