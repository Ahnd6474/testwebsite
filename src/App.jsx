import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>The Singularity</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          특이점은 온다
        </p>
      </div>
      <p className="read-the-docs">
        Initializing the futuristic prototype...
      </p>
    </>
  )
}

export default App
