import watercolorBalloons from '../assets/image (15).png'
import sunflowerBouquet from '../assets/image (20).png'
import './BirthdayWish.css'

const birthdayGirlPhoto =
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85'

function BirthdayWish() {
  return (
    <main className="birthday-wish-page">
      <section className="wish-layout" aria-label="Your birthday surprise">
        <div className="wish-portrait">
          <img className="portrait-balloons" src={watercolorBalloons} alt="" aria-hidden="true" />
          <figure className="portrait-polaroid">
            <span className="portrait-tape" aria-hidden="true" />
            <img className="birthday-girl-photo" src={birthdayGirlPhoto} alt="Portrait of the birthday girl" />
            <figcaption>It’s your day to shine!</figcaption>
          </figure>
          <img className="portrait-flowers" src={sunflowerBouquet} alt="" aria-hidden="true" />
          <span className="portrait-sparkle portrait-sparkle-one" aria-hidden="true">✦</span>
          <span className="portrait-sparkle portrait-sparkle-two" aria-hidden="true">✧</span>
        </div>

        <article className="birthday-wish-card" aria-labelledby="birthday-wish-title">
          <p className="wish-eyebrow">To the birthday star</p>
          <h1 id="birthday-wish-title">
            Happy Birthday,
            <span> sunshine!</span>
          </h1>
          <p className="wish-message">
            May your day be filled with laughter, love, and all the little things
            that make you happiest. Here’s to a bright new year full of beautiful
            memories, lovely surprises, and dreams coming true.
          </p>
          <div className="wish-divider" aria-hidden="true"><span>✦</span></div>
          <p className="wish-signoff">You deserve all the happiness in the world.</p>
          <div className="wish-tags" aria-label="Birthday wishes">
            <span>Big laughs</span>
            <span>Sweet surprises</span>
            <span>Dreams come true</span>
          </div>
          <p className="wish-footer">Celebrate big today <span aria-hidden="true">♥</span></p>
        </article>
      </section>
    </main>
  )
}

export default BirthdayWish
