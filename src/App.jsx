import { useState } from '"'"'react'"'"
import Hero from '"'"'./components/Hero'"'"
import Prediction from '"'"'./components/Prediction'"'"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <Hero />

      <main className="main-content">
        <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
            Interactions: {count}
          </button>
          <p>
            Ready for the transformation?
          </p>
        </div>

        <Prediction />
      </main>

      <footer className="footer">
        <p className="read-the-docs">
          Initializing the futuristic prototype...
        </p>
      </footer>
    </div>
  )
}

export default App
