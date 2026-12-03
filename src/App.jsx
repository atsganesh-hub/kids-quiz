
import { useState, useEffect } from 'react'
import Categories from './Categories'
import Login from './Login'
import Signup from './Signup'
import AdminDashboard from './AdminDashboard'
import Track from './Track'
import './App.css'

function App() {
  const [page, setPage] = useState('home')
  const [currentUser, setCurrentUser] = useState(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast('')
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [toast])

  const handleLogin = (role, user) => {
    if (role === 'admin') {
      setCurrentUser(null)
      setToast('Admin Login Successful! 🎉')
      setPage('admin')
    } else {
      setCurrentUser(user)
      setToast('Login Successful! Welcome! 🎉')
      setPage('categories')
    }
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setPage('home')
  }

  return (
    <>
      {toast && (
        <div className="toast-message success">
          <span>✓</span>
          {toast}
          <button onClick={() => setToast('')}>×</button>
        </div>
      )}

      {page === 'login' && (
        <Login
          onLogin={handleLogin}
          onBack={() => setPage('home')}
          onSignup={() => setPage('signup')}
        />
      )}

      {page === 'signup' && (
        <Signup
          onBack={() => setPage('home')}
          onSignup={() => setPage('login')}
        />
      )}

      {page === 'categories' && (
        <Categories
          onBack={handleLogout}
          onHistory={() => setPage('track')}
          userEmail={currentUser?.email}
        />
      )}

      {page === 'track' && (
        <Track
          onBack={() => setPage('categories')}
          userEmail={currentUser?.email}
        />
      )}

      {page === 'admin' && (
        <AdminDashboard onLogout={handleLogout} />
      )}

      {page === 'home' && (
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
                Learning is fun! Test your knowledge with exciting
                quizzes and challenges.
              </p>

              <button
                className="start-btn"
                onClick={() => setPage('login')}
              >
                Start Quiz 🚀
              </button>

              <div style={{ marginTop: '20px' }}>
                <button onClick={() => setPage('login')}>
                  Login
                </button>

                <button
                  onClick={() => setPage('signup')}
                  style={{ marginLeft: '10px' }}
                >
                  Sign Up
                </button>
              </div>
            </div>

            <div className="hero-image">

              <div className="emoji">🧒🏻 📚 🧠</div>

              <img
                src="/web.jpg"
                alt="Kids Learning Together"
                className="home-learning-image"
              />

              <h2>Let's Learn Together!</h2>

            </div>

          </main>

          <footer>
            Made with ❤️ for Kids

            <div className="instagram-section">
              <a
                href="https://www.instagram.com/its_me_tulasi._/"
                target="_blank"
                rel="noopener noreferrer"
                className="insta-follow"
              >
                📸 Follow Me on Instagram
              </a>

              <p>@its_me_tulasi._</p>
            </div>
          </footer>

        </div>
      )}
    </>
  )
}

export default App
