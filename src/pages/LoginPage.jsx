import { useMemo, useState } from 'react'
import { getHashRoute, navigateTo } from '../utils/router'

function LoginPage({ onLogin, nextOverride = '' }) {
  const route = getHashRoute()
  const nextPath = useMemo(() => {
    if (nextOverride) return nextOverride
    const query = route.split('?')[1]
    const params = new URLSearchParams(query || '')
    return params.get('next') || '/learn/macbook'
  }, [nextOverride, route])

  const [activeTab, setActiveTab] = useState('login')
  const [showLoginPassword, setShowLoginPassword] = useState(false)
  const [showRegisterPassword, setShowRegisterPassword] = useState(false)
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    dob: '',
  })
  const [message, setMessage] = useState({ type: '', text: '' })

  const handleLoginSubmit = (event) => {
    event.preventDefault()
    if (!loginForm.email.trim() || !loginForm.password.trim()) {
      setMessage({ type: 'error', text: 'Please enter email and password.' })
      return
    }

    onLogin(loginForm.email.split('@')[0] || 'user')
    navigateTo(nextPath)
  }

  const handleRegisterSubmit = (event) => {
    event.preventDefault()
    if (
      !registerForm.fullName.trim() ||
      !registerForm.email.trim() ||
      !registerForm.username.trim() ||
      !registerForm.password ||
      !registerForm.confirmPassword ||
      !registerForm.dob
    ) {
      setMessage({ type: 'error', text: 'Please fill all required fields.' })
      return
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match.' })
      return
    }

    onLogin(registerForm.username)
    navigateTo(nextPath)
  }

  return (
    <main className="page-shell">
      <section className="auth-card">
        <p className="eyebrow">Authentication</p>
        <h1>Login or create a demo account</h1>
        <p className="hero-copy">
          Sign in to continue to the learning modules, quizzes, and feedback section.
        </p>

        <div className="tab-row">
          <button
            type="button"
            className={activeTab === 'login' ? 'tab-btn active' : 'tab-btn'}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={activeTab === 'register' ? 'tab-btn active' : 'tab-btn'}
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
        </div>

        {activeTab === 'login' ? (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={loginForm.email}
                onChange={(event) => setLoginForm({ ...loginForm, email: event.target.value })}
                placeholder="you@example.com"
              />
            </label>

            <label>
              Password
              <div className="password-row">
                <input
                  type={showLoginPassword ? 'text' : 'password'}
                  name="password"
                  value={loginForm.password}
                  onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })}
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => setShowLoginPassword((current) => !current)}
                >
                  {showLoginPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>

            <button type="submit" className="primary-btn">
              Login
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleRegisterSubmit}>
            <label>
              Full Name
              <input
                type="text"
                value={registerForm.fullName}
                onChange={(event) => setRegisterForm({ ...registerForm, fullName: event.target.value })}
                placeholder="Your full name"
              />
            </label>

            <label>
              Email
              <input
                type="email"
                value={registerForm.email}
                onChange={(event) => setRegisterForm({ ...registerForm, email: event.target.value })}
                placeholder="you@example.com"
              />
            </label>

            <label>
              Username
              <input
                type="text"
                value={registerForm.username}
                onChange={(event) => setRegisterForm({ ...registerForm, username: event.target.value })}
                placeholder="Choose a username"
              />
            </label>

            <label>
              Password
              <div className="password-row">
                <input
                  type={showRegisterPassword ? 'text' : 'password'}
                  value={registerForm.password}
                  onChange={(event) => setRegisterForm({ ...registerForm, password: event.target.value })}
                  placeholder="Strong password"
                />
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => setShowRegisterPassword((current) => !current)}
                >
                  {showRegisterPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>

            <label>
              Confirm Password
              <input
                type="password"
                value={registerForm.confirmPassword}
                onChange={(event) => setRegisterForm({ ...registerForm, confirmPassword: event.target.value })}
                placeholder="Re-enter password"
              />
            </label>

            <label>
              Date of Birth
              <input
                type="date"
                value={registerForm.dob}
                onChange={(event) => setRegisterForm({ ...registerForm, dob: event.target.value })}
              />
            </label>

            <button type="submit" className="primary-btn">
              Create Account
            </button>
          </form>
        )}

        {message.text ? <p className={`message ${message.type}`}>{message.text}</p> : null}
      </section>
    </main>
  )
}

export default LoginPage


//hooks