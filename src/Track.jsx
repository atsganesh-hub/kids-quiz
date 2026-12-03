
import { useState, useEffect } from 'react'
import './Track.css'

function Track({ onBack, userEmail }) {
  const [results, setResults] = useState([])

  useEffect(() => {
    const savedResults = JSON.parse(
      localStorage.getItem('quizResults') || '[]'
    )

    // Show only the logged-in user's results
    const userResults = savedResults.filter(
      result =>
        result.userEmail?.toLowerCase() === userEmail?.toLowerCase()
    )

    setResults(userResults.reverse())
  }, [userEmail])

  return (
    <div className="track-container">

      <h1>📊 My Quiz History</h1>

      <p>Welcome! Check your previous quiz attempts.</p>

      {results.length === 0 ? (
        <div className="no-history">
          <h2>📚 No Quiz History Yet!</h2>
          <p>Attempt a quiz to see your results here.</p>
        </div>
      ) : (
        <div className="history-list">

          {results.map((result, index) => (
            <div className="history-card" key={index}>

              <h2>{result.category}</h2>

              <p>
                🏆 Score: {result.score}/{result.total}
              </p>

              <p>
                📈 Percentage: {result.percentage}%
              </p>

              <p>
                📅 Date: {result.date}
              </p>

            </div>
          ))}

        </div>
      )}

      <button className="back-btn" onClick={onBack}>
        ⬅ Back
      </button>

    </div>
  )
}

export default Track
