import { useState } from 'react'
import { Login } from './components/Login'
import { Chat } from './components/Chat'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('authenticated') === 'true'
  })

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  return (
    <>
      {isAuthenticated ? <Chat /> : <Login onLogin={handleLogin} />}
    </>
  )
}

export default App
