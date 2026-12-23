import { useEffect } from 'react'
import flowerSticker from '../assets/image (19).png'
import './BirthdayLoading.css'

const birthdayGirlPhoto =
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85'

function BirthdayLoading({ onComplete }) {
  useEffect(() => {
    const timeoutId = window.setTimeout(onComplete, 950)
    return () => window.clearTimeout(timeoutId)
  }, [onComplete])

  return (
    <main className="birthday-loading-page">
      <section className="birthday-loading-card" role="status" aria-live="polite">
        <div className="loader-balloon-bunch" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="loading-decoration loading-decoration-flowers" aria-hidden="true">
          <img src={flowerSticker} alt="" />
        </div>
        <div className="loading-portrait">
          <span className="loading-photo-tape" aria-hidden="true" />
          <img src={birthdayGirlPhoto} alt="" />
          <span className="loading-heart" aria-hidden="true">♥</span>
        </div>
        <p className="loading-eyebrow">A little surprise is on its way</p>
        <h1>Getting a little birthday magic ready...</h1>
        <p className="loading-message">Your special moment is almost here</p>
        <div
          className="loading-progress"
          role="progressbar"
          aria-label="Preparing birthday wishes"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <span />
        </div>
      </section>
    </main>
  )
}

export default BirthdayLoading
