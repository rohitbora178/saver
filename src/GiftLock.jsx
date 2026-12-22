import { useState } from 'react'
import './GiftLock.css'

const PASSCODE = '1111'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85',
    alt: 'A smiling woman in soft golden light',
  },
  {
    src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=85',
    alt: 'A colorful birthday surprise with balloons',
  },
  {
    src: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1000&q=85',
    alt: 'A stylish birthday portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&q=85',
    alt: 'A festive birthday celebration',
  },
]

const initialPhoto = {
  src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
  alt: 'A warm portrait for a special birthday',
}

const keypadRows = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['*', '0', '#'],
]

function GiftLock() {
  const [passcode, setPasscode] = useState('')
  const [message, setMessage] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [photoIndex, setPhotoIndex] = useState(-1)
  const photo = photoIndex < 0 ? initialPhoto : photos[photoIndex]

  const addDigit = (digit) => {
    if (unlocked || passcode.length >= 4) return
    setPasscode((current) => `${current}${digit}`)
    setPhotoIndex((current) => (current + 1) % photos.length)
    setMessage('')
  }

  const deleteDigit = () => {
    if (unlocked) return
    setPasscode((current) => current.slice(0, -1))
    setMessage('')
  }

  const clearPasscode = () => {
    if (unlocked) return
    setPasscode('')
    setMessage('')
  }

  const submitPasscode = () => {
    if (unlocked) return
    if (passcode.length !== 4) {
      setMessage('Please enter all 4 digits.')
      return
    }
    if (passcode === PASSCODE) {
      setUnlocked(true)
      setMessage('You did it! Your birthday surprise is unlocked.')
      return
    }
    setMessage('That code didn’t open your surprise. Try again!')
  }

  const handleKeyDown = (event) => {
    if (/^[0-9]$/.test(event.key)) {
      event.preventDefault()
      addDigit(event.key)
    } else if (event.key === 'Backspace') {
      event.preventDefault()
      deleteDigit()
    } else if (event.key === '*') {
      event.preventDefault()
      clearPasscode()
    } else if (event.key === '#') {
      event.preventDefault()
      deleteDigit()
    } else if (event.key === 'Escape') {
      clearPasscode()
    } else if (event.key === 'Enter') {
      event.preventDefault()
      submitPasscode()
    }
  }

  return (
    <main className="gift-lock-page" onKeyDown={handleKeyDown}>
      <div className="gift-lock-layout">
        <section className="birthday-photo" aria-label="Birthday photo">
          <div className="balloon-cluster" aria-hidden="true">
            <span className="balloon balloon-one" />
            <span className="balloon balloon-two" />
            <span className="balloon balloon-three" />
            <span className="balloon balloon-four" />
          </div>
          <div className="polaroid">
            <span className="photo-tape" aria-hidden="true" />
            <img
              key={photo.src}
              className="polaroid-image"
              src={photo.src}
              alt={photo.alt}
            />
            <p className="polaroid-caption">It’s your special day!</p>
          </div>
          <span className="celebration-glasses" aria-hidden="true">
            🥂
          </span>
        </section>

        <section className="passcode-panel" aria-labelledby="passcode-title">
          <p className="passcode-eyebrow">A little something for you <span aria-hidden="true">✦</span></p>
          <h1 id="passcode-title">
            {unlocked ? 'Surprise unlocked!' : 'Enter a passcode'}
          </h1>

          <div
            className="passcode-display"
            aria-label={`${passcode.length} of 4 digits entered`}
            aria-live="polite"
          >
            {Array.from({ length: 4 }, (_, index) => (
              <span className="passcode-slot" key={index}>
                {passcode[index] || ''}
              </span>
            ))}
          </div>

          <div className="number-pad" aria-label="Passcode keypad">
            {keypadRows.flat().map((key) => (
              <button
                className="number-key"
                type="button"
                key={key}
                onClick={() => {
                  if (key === '*') clearPasscode()
                  else if (key === '#') deleteDigit()
                  else addDigit(key)
                }}
                aria-label={
                  key === '*' ? 'Clear passcode' : key === '#' ? 'Delete last digit' : key
                }
                disabled={unlocked || (passcode.length === 4 && key !== '*' && key !== '#')}
              >
                {key}
              </button>
            ))}
          </div>

          <button
            className="enter-button"
            type="button"
            onClick={submitPasscode}
            disabled={unlocked}
          >
            {unlocked ? 'Unlocked' : 'Enter'}
          </button>
          <p className={`passcode-message${message && !unlocked ? ' is-error' : ''}`} role="status">
            {message || 'Hint: enter your 4-digit birthday code ✨'}
          </p>
        </section>
      </div>
    </main>
  )
}

export default GiftLock
