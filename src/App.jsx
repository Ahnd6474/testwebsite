import Hero from './components/Hero'
import Prediction from './components/Prediction'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Hero />

      <main className="content-shell">
        <section className="intro-card" aria-labelledby="mission-title">
          <p className="eyebrow">Singularity Pulse</p>
          <h2 id="mission-title">Threshold of the Next Era</h2>
          <p>
            The interface below simulates a future-facing forecast where intelligence,
            systems, and human agency converge. Toggle prediction models to explore
            different trajectories toward the singularity.
          </p>
        </section>

        <section className="prediction-shell" aria-labelledby="prediction-title">
          <h2 id="prediction-title">Singularity Forecast Console</h2>
          <p className="section-subtitle">
            Live timeline projection with interactive scenario switching.
          </p>
          <Prediction />
        </section>
      </main>

      <footer className="footer">
        <p className="footer-copy">
          Initializing the singularity interface...
        </p>
      </footer>
    </div>
  )
}

export default App
