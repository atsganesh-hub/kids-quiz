
import { useState } from 'react'
import './App.css'

function Login({ onLogin, onBack, onSignup }) {
  const [role, setRole] = useState('user')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    if (role === 'admin') {
      if (email === 'admin' && password === 'admin123') {
        onLogin('admin')
      } else {
        setError('Invalid admin username or password!')
      }
    } else {
      const users = JSON.parse(
        localStorage.getItem('quizUsers') || '[]'
      )

      const foundUser = users.find(
        user =>
          user.email === email &&
          user.password === password
      )

      if (foundUser) {
        onLogin('user', foundUser)
      } else {
        setError('Invalid email or password. Please sign up!')
      }
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <button onClick={onBack}>⬅ Back</button>

        <h1>🎓 Kids Quiz</h1>
        <h2>Welcome Back!</h2>

        <div className="login-tabs">
          <button
            className={role === 'user' ? 'active' : ''}
            onClick={() => {
              setRole('user')
              setError('')
              setEmail('')
              setPassword('')
            }}
          >
            User Login
          </button>

          <button
            className={role === 'admin' ? 'active' : ''}
            onClick={() => {
              setRole('admin')
              setError('')
              setEmail('')
              setPassword('')
            }}
          >
            Admin Login
          </button>
        </div>

        <form onSubmit={handleLogin}>

          <label>
            {role === 'admin' ? 'Username' : 'Email'}
          </label>

          <input
            type={role === 'admin' ? 'text' : 'email'}
            placeholder={
              role === 'admin'
                ? 'Enter admin username'
                : 'Enter your email'
            }
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <div className="password-box">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <span
              className="password-eye"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? '🙈' : '👁️'}
            </span>
          </div>

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button type="submit" className="login-submit">
            Login 🚀
          </button>

        </form>

        {role === 'user' ? (
          <p>
            New user?{' '}
            <span
              className="signup-link"
              onClick={onSignup}
            >
              Sign up to create an account.
            </span>
          </p>
        ) : (
          <p>Admin access only</p>
        )}

      </div>
    </div>
  )
}

export default Login
