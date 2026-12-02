
import { useState } from 'react'
import Categories from './Categories'
import './App.css'

function App() {
  const [showCategories, setShowCategories] = useState(false)

  if (showCategories) {
    return (
      <Categories
        onBack={() => setShowCategories(false)}
      />
    )
  }

  return (
    <div className="home-container">

      <nav className="navbar">
        <h2>🎓 Kids Quiz</h2>
        <span>Learn • Play • Grow</span>
      </nav>

      <main className="hero">

        <div className="hero-content">
          <h1>
            Welcome to <span>Kids Quiz!</span>
          </h1>

          <p>
            Learning is fun! Test your knowledge
            with exciting quizzes and challenges.
          </p>

          <button
            className="start-btn"
            onClick={() => setShowCategories(true)}
          >
            Start Quiz 🚀
          </button>
        </div>

        <div className="hero-image">
          <div className="emoji">🧒🏻 📚 🧠</div>
          <h2>Let's Learn Together!</h2>
        </div>

      </main>

      <footer>
        Made with ❤️ for Kids
      </footer>

    </div>
  )
}

export default App
