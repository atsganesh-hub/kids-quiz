
import { useState } from 'react'
import Quiz from './Quiz'

function Categories({ onBack, onHistory, userEmail }) {
  const [selectedCategory, setSelectedCategory] = useState('')

  if (selectedCategory) {
    return (
      <Quiz
        category={selectedCategory}
        userEmail={userEmail}
        onBack={() => setSelectedCategory('')}
      />
    )
  }

  return (
    <div className="categories-container">

      <button onClick={onBack}>
        ⬅ Back to Home
      </button>

      <button
        onClick={onHistory}
        style={{ marginLeft: '10px' }}
      >
        📊 My Quiz History
      </button>

      <h1>Choose Your Quiz Category 🎯</h1>

      <p>Select your favourite subject and start learning!</p>

      <div className="category-list">

        <div className="category-card">
          <h2>🔢 Maths</h2>
          <p>Play with numbers!</p>
          <button onClick={() => setSelectedCategory('Maths')}>
            Start
          </button>
        </div>

        <div className="category-card">
          <h2>📖 English</h2>
          <p>Improve your English!</p>
          <button onClick={() => setSelectedCategory('English')}>
            Start
          </button>
        </div>

        <div className="category-card">
          <h2>🔬 Science</h2>
          <p>Explore the world!</p>
          <button onClick={() => setSelectedCategory('Science')}>
            Start
          </button>
        </div>

        <div className="category-card">
          <h2>🌍 General Knowledge</h2>
          <p>Discover new things!</p>
          <button onClick={() => setSelectedCategory('General Knowledge')}>
            Start
          </button>
        </div>

      </div>
    </div>
  )
}

export default Categories
