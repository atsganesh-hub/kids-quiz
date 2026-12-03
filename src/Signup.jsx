
import { useState } from 'react'
import './App.css'

function Signup({ onBack, onSignup }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSignup = (e) => {
    e.preventDefault()
    setError('')

    const users = JSON.parse(
      localStorage.getItem('quizUsers') || '[]'
    )

    const existingUser = users.find(
      user => user.email === email
    )

    if (existingUser) {
      setError('This email is already registered!')
      return
    }

    const newUser = {
      name,
      email,
      password
    }

    users.push(newUser)

    localStorage.setItem(
      'quizUsers',
      JSON.stringify(users)
    )

    alert('Account created successfully!')

    onSignup()
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <button onClick={onBack}>⬅ Back</button>

        <h1>🎓 Kids Quiz</h1>
        <h2>Create Account</h2>

        <form onSubmit={handleSignup}>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create password"
            minLength="6"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-submit">
            Sign Up 🎉
          </button>

        </form>

        <p>Join us and start learning!</p>

      </div>
    </div>
  )
}

export default Signup
