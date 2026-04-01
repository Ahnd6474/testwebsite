import './Hero.css'

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="hero-kicker">2045 Signal</p>
        <h1 id="hero-title" className="hero-title">
          The Singularity
        </h1>
        <p className="hero-subtitle">특이점이 다가온다</p>
        <div className="hero-divider" aria-hidden="true" />
        <p className="hero-description">
          Scan the horizon where machine intelligence, human ambition, and
          accelerating systems begin to merge into a new technological era.
        </p>
      </div>

      <div className="hero-background" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow" />
      </div>
    </section>
  )
}

export default Hero
