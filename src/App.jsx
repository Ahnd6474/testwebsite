import Hero from './components/Hero'
import Prediction from './components/Prediction'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Hero />

      <main className="content-shell">
        <section className="intro-card" aria-labelledby="mission-title">
          <div className="intro-heading">
            <p className="eyebrow">Singularity Pulse</p>
            <h2 id="mission-title">From Idea to Inflection Point</h2>
            <p className="intro-lead">
              The singularity is often described as the moment when technological
              progress becomes so fast, and machine intelligence so capable, that
              ordinary forecasting breaks down.
            </p>
          </div>

          <div className="narrative-grid" aria-label="Singularity narrative stages">
            <article className="narrative-panel">
              <h3>Why people watch for it</h3>
              <p>
                Researchers, founders, and futurists treat the singularity as a
                threshold where AI stops acting like a tool upgrade and starts
                reshaping medicine, labor, science, and governance at civilizational
                speed.
              </p>
            </article>
            <article className="narrative-panel">
              <h3>Why timelines differ</h3>
              <p>
                Predictions split because they depend on uncertain variables:
                compute, alignment, public policy, hardware limits, and how quickly
                humans can absorb each new capability wave.
              </p>
            </article>
            <article className="narrative-panel">
              <h3>Why this console matters</h3>
              <p>
                The forecast below turns that debate into a guided simulation,
                letting you compare different assumptions and see how each path
                changes the shape of the future.
              </p>
            </article>
          </div>
        </section>

        <section className="transition-band" aria-labelledby="transition-title">
          <p className="eyebrow">Scenario Bridge</p>
          <div className="transition-copy">
            <h2 id="transition-title">The question is no longer whether change is coming.</h2>
            <p>
              The harder question is how abrupt the transition becomes once
              intelligence can recursively improve the systems that created it.
              The console below frames that uncertainty as a set of competing
              singularity narratives.
            </p>
          </div>
        </section>

        <section className="prediction-shell" aria-labelledby="prediction-title">
          <h2 id="prediction-title">Singularity Forecast Console</h2>
          <p className="section-subtitle">
            Compare three futures, each with a different theory about how fast
            intelligence scales and how deeply that acceleration transforms society.
          </p>
          <Prediction />
        </section>
      </main>

      <footer className="footer">
        <p className="footer-copy">
          Tracking the signals between speculation, acceleration, and arrival.
        </p>
      </footer>
    </div>
  )
}

export default App
