import { useEffect, useState } from 'react'
import './Prediction.css'

const PREDICTION_MODELS = {
  kurzweil: {
    name: 'Ray Kurzweil',
    date: '2045-01-01',
    iq_estimate: '1,000,000x',
    impact: 'Extreme (Biological/AI merger)'
  },
  conservative: {
    name: 'Conservative AI',
    date: '2060-01-01',
    iq_estimate: '10,000x',
    impact: 'High (Automation Focus)'
  },
  aggressive: {
    name: 'Aggressive AGIs',
    date: '2030-01-01',
    iq_estimate: 'Infinity',
    impact: 'Total Transformation'
  }
}

function calculateTimeLeft(targetDate) {
  const difference = +new Date(targetDate) - +new Date()

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  }
}

function Prediction() {
  const [activeModel, setActiveModel] = useState('kurzweil')
  const [timeLeft, setTimeLeft] = useState(
    calculateTimeLeft(PREDICTION_MODELS.kurzweil.date)
  )

  useEffect(() => {
    const syncCountdown = () => {
      setTimeLeft(calculateTimeLeft(PREDICTION_MODELS[activeModel].date))
    }

    syncCountdown()

    const timer = setInterval(syncCountdown, 1000)
    return () => clearInterval(timer)
  }, [activeModel])

  const model = PREDICTION_MODELS[activeModel]

  return (
    <div className="prediction-container">
      <div className="model-selector">
        {Object.entries(PREDICTION_MODELS).map(([key, predictionModel]) => (
          <button
            key={key}
            className={`model-btn ${activeModel === key ? 'active' : ''}`}
            onClick={() => setActiveModel(key)}
            aria-pressed={activeModel === key}
          >
            {predictionModel.name}
          </button>
        ))}
      </div>

      <div className="countdown-display">
        <h2>Singularity Arrival Countdown</h2>
        <div className="timer">
          <div className="timer-segment">
            <span className="time">{timeLeft.days}</span>
            <span className="label">Days</span>
          </div>
          <div className="timer-segment">
            <span className="time">{timeLeft.hours}</span>
            <span className="label">Hours</span>
          </div>
          <div className="timer-segment">
            <span className="time">{timeLeft.minutes}</span>
            <span className="label">Minutes</span>
          </div>
          <div className="timer-segment">
            <span className="time">{timeLeft.seconds}</span>
            <span className="label">Seconds</span>
          </div>
        </div>
      </div>

      <div className="stats-panel">
        <h3>Arrival Stats: {model.name} Model</h3>
        <div className="stat-item">
          <span className="stat-label">Projected Date:</span>
          <span className="stat-value">{model.date}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Est. IQ Multiplier:</span>
          <span className="stat-value highlight">{model.iq_estimate}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Societal Impact:</span>
          <span className="stat-value">{model.impact}</span>
        </div>
      </div>
    </div>
  )
}

export default Prediction
