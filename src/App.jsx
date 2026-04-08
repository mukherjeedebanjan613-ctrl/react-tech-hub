import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { findModuleByPath } from './data/modules'
import ConfirmationPage from './pages/ConfirmationPage'
import FeedbackPage from './pages/FeedbackPage'
import HomePage from './pages/HomePage'
import LearnPage from './pages/LearnPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import QuizPage from './pages/QuizPage'
import { getHashRoute, navigateTo } from './utils/router'
import { AUTH_COOKIE, getCookie, removeCookie, setCookie } from './utils/storage'

function App() {
  const [route, setRoute] = useState(getHashRoute())
  const [user, setUser] = useState(getCookie(AUTH_COOKIE))

  useEffect(() => {
    const handleRouteChange = () => setRoute(getHashRoute())
    window.addEventListener('hashchange', handleRouteChange)

    if (!window.location.hash) {
      navigateTo('/')
    }

    return () => window.removeEventListener('hashchange', handleRouteChange)
  }, [])

  const currentPath = route.split('?')[0]
  const currentModule = findModuleByPath(currentPath)

  const login = (username) => {
    setCookie(AUTH_COOKIE, username, 7)
    setUser(username)
  }

  const logout = () => {
    removeCookie(AUTH_COOKIE)
    setUser('')
    navigateTo('/login')
  }

  const isProtected =
    currentPath.startsWith('/learn/') ||
    currentPath.startsWith('/quiz/') ||
    currentPath === '/feedback' ||
    currentPath === '/confirmation'

  if (!user && isProtected) {
    return (
      <div className="app-shell">
        <Navbar route={currentPath} user={user} onLogout={logout} />
        <LoginPage onLogin={login} nextOverride={currentPath} />
      </div>
    )
  }

  let content = <NotFoundPage />

  if (currentPath === '/') content = <HomePage />
  if (currentPath === '/login') content = <LoginPage onLogin={login} />
  if (currentPath.startsWith('/learn/') && currentModule) content = <LearnPage module={currentModule} />
  if (currentPath.startsWith('/quiz/') && currentModule) content = <QuizPage module={currentModule} />
  if (currentPath === '/feedback') content = <FeedbackPage />
  if (currentPath === '/confirmation') content = <ConfirmationPage />

  return (
    <div className="app-shell">
      <Navbar route={currentPath} user={user} onLogout={logout} />
      {content}
    </div>
  )
}

export default App

//props,routing logic,hooks