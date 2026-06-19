import { useState, useEffect } from 'react';
import SetupWizard from './pages/SetupWizard';
import FloatingOrb from './pages/FloatingOrb';
import CompactAssistant from './pages/CompactAssistant';
import MainWindow from './layouts/MainWindow';

function App() {
  const [view, setView] = useState<'setup' | 'orb' | 'compact' | 'main'>('setup');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const windowType = params.get('window');
    if (windowType) {
      setView(windowType as any);
    }
  }, []);

  const handleSetupComplete = () => {
    setView('orb');
  };

  const handleExpandOrb = () => {
    setView('compact');
  };

  const handleCollapseCompact = () => {
    setView('orb');
  };

  const handleExpandToMain = () => {
    setView('main');
  };

  const handleCloseMain = () => {
    setView('orb');
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-background">
      {view === 'setup' && <SetupWizard onComplete={handleSetupComplete} />}
      {view === 'orb' && <FloatingOrb onExpand={handleExpandOrb} />}
      {view === 'compact' && <CompactAssistant onExpand={handleExpandToMain} onCollapse={handleCollapseCompact} />}
      {view === 'main' && <MainWindow onClose={handleCloseMain} />}
    </div>
  );
}

export default App;
