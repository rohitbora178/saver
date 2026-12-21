import { useRef, useState } from 'react'
import './GiftLock.css'

const GIFT_PIN = '1036'

function GiftLock() {
  const [digits, setDigits] = useState(['', '', '', ''])
  const [feedback, setFeedback] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const inputs = useRef([])

  function updateDigit(index, value) {
    const digit = value.replace(/\D/g, '').slice(-1)
    setDigits((current) => {
      const next = [...current]
      next[index] = digit
      return next
    })
    setFeedback('')
    setIsUnlocked(false)

    if (digit && index < inputs.current.length - 1) {
      inputs.current[index + 1]?.focus()
    }
  }

  function handleKeyDown(index, event) {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus()
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      inputs.current[index - 1]?.focus()
    }

    if (event.key === 'ArrowRight' && index < inputs.current.length - 1) {
      inputs.current[index + 1]?.focus()
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (digits.some((digit) => !digit)) {
      setFeedback('Please enter all four digits.')
      return
    }

    if (digits.join('') !== GIFT_PIN) {
      setFeedback('That PIN is incorrect. Please try again.')
      setIsUnlocked(false)
      return
    }
    
    setIsUnlocked(true)
  }

  return (
    <main className="gift-lock-page">
      <section className="gift-lock-card" aria-labelledby="gift-title">
        <svg
          className="gift-envelope"
          viewBox="0 0 240 160"
          role="img"
          aria-label="Locked envelope"
        >
          <rect
            className="envelope-paper"
            x="7"
            y="7"
            width="226"
            height="146"
            rx="12"
          />
          <path className="envelope-flap" d="M 9 17 L 120 96 L 231 17" />
          <circle className="lock-disc" cx="120" cy="96" r="31" />
          <rect className="lock-body" x="107" y="94" width="26" height="19" rx="2" />
          <path className="lock-shackle" d="M 111 94 V 88 A 9 9 0 0 1 129 88 V 94" />
        </svg>

        <p className="gift-eyebrow">A PRIVATE GIFT</p>
        <h1 id="gift-title">For Shraddha</h1>
        <p className="gift-description">
          Rohit locked this gift. Enter the 4-digit PIN to open it.
        </p>

        <form className="gift-pin-form" onSubmit={handleSubmit}>
          <div className="gift-pin-inputs" aria-label="Enter your 4-digit PIN">
            {digits.map((digit, index) => (
              <input
                key={`pin-${index}`}
                ref={(element) => {
                  inputs.current[index] = element
                }}
                aria-label={`PIN digit ${index + 1}`}
                autoComplete={index === 0 ? 'one-time-code' : 'off'}
                inputMode="numeric"
                maxLength={1}
                pattern="[0-9]"
                type="text"
                value={digit}
                onChange={(event) => updateDigit(index, event.target.value)}
                onKeyDown={(event) => handleKeyDown(index, event)}
              />
            ))}
          </div>

          <p className="gift-ask">Ask Rohit if you do not have it.</p>
          <p className="gift-hint">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 18h6m-5 3h4m-2-20a7 7 0 0 0-4 12.7c.8.6 1.3 1.5 1.4 2.3h5.2c.1-.8.6-1.7 1.4-2.3A7 7 0 0 0 12 1Z" />
            </svg>
            <span>Hint from Rohit: wedding date</span>
          </p>
          <button className="gift-open-button" type="submit">
            Open the gift
          </button>
          <p
            className={`gift-feedback${isUnlocked ? ' is-success' : ''}`}
            role="status"
            aria-live="polite"
          >
            {feedback}
          </p>
        </form>
      </section>
    </main>
  )
}

export default GiftLock
