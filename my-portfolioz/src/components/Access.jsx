import { useState } from 'react'
import './Access.css'

function Access() {
  const [mode, setMode] = useState('login')

  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [agree, setAgree] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()

    if (mode === 'register') {
      if (password !== confirmPassword) {
        alert('Passwords do not match')
        return
      }

      if (!agree) {
        alert('You must agree to the terms and conditions')
        return
      }

      alert(`Account created for: ${name}`)
    } else {
      alert(`Welcome back: ${email}`)
    }

    
    setName('')
    setUsername('')
    setEmail('')
    setPassword('')
    setConfirmPassword('')
    setAgree(false)
  }

  return (
    <div className="access-container">
      <div className="access-box">

        {}
        <div className="access-switch">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => setMode('login')}
          >
            Login
          </button>

          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            onClick={() => setMode('register')}
          >
            Register
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <h2>
            {mode === 'login'
              ? 'Sign In to Continue'
              : 'Create Your Account'}
          </h2>

          {mode === 'register' && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {mode === 'register' && (
            <>
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <label className="terms">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                />
                I agree to the Terms & Conditions
              </label>
            </>
          )}

          <button className="main-btn" type="submit">
            {mode === 'login' ? 'Login' : 'Register'}
          </button>
        </form>

      </div>
    </div>
  )
}

export default Access
