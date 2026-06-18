import { useState, useEffect } from 'react'
import { Orb } from './pages/Orb'
import { Compact } from './pages/Compact'
import { MainLayout } from './layouts/MainLayout'
import { SetupWizard } from './pages/SetupWizard'
import { Chat } from './pages/Chat'
import { Settings } from './pages/Settings'

function App() {
  const [route, setRoute] = useState(window.location.hash || '#/')
  const [isSetupComplete, setIsSetupComplete] = useState(false)

  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', handleHashChange)

    // Listen for navigation from main process
    const unlisten = window.ipcRenderer?.on('navigate', (_event, path: string) => {
      window.location.hash = path
    })

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      if (typeof unlisten === 'function') unlisten()
    }
  }, [])

  // Basic Router logic
  const renderRoute = () => {
    if (route.startsWith('#orb')) return <Orb />
    if (route.startsWith('#compact')) return <Compact />

    if (!isSetupComplete && !route.includes('settings')) {
      return <SetupWizard onComplete={() => setIsSetupComplete(true)} />
    }

    return (
      <MainLayout>
        {route.startsWith('#/settings') ? <Settings /> : <Chat />}
      </MainLayout>
    )
  }

  return (
    <div className="h-screen w-screen overflow-hidden text-slate-200">
      {renderRoute()}
    </div>
  )
}

export default App
