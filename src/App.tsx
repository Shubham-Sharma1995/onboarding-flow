import React from 'react';
import { useAppSelector } from './store';
import { LoginPage } from './pages/LoginPage';
import { OnboardingWizard } from './pages/OnboardingWizard';
import { HomePage } from './pages/HomePage';
import { ThemeToggle } from './components/ThemeToggle';
import { Compass, UserCheck } from 'lucide-react';

export const App: React.FC = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { completed } = useAppSelector((state) => state.onboarding);

  // Render view based on state
  const renderView = () => {
    if (completed) {
      return <HomePage />;
    }
    if (isAuthenticated) {
      return <OnboardingWizard />;
    }
    return <LoginPage />;
  };

  return (
    <>
      {/* Background ambient glowing balls */}
      <div className="glow-blob glow-blob-1" aria-hidden="true"></div>
      <div className="glow-blob glow-blob-2" aria-hidden="true"></div>

      {/* Global Header */}
      <header className="app-header">
        <div className="logo" aria-label="Aura Logo">
          <Compass size={28} />
          <span>Aura</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {isAuthenticated && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                background: 'var(--glass-tint)',
                padding: '0.4rem 0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--card-border)',
              }}
            >
              <UserCheck size={16} style={{ color: 'var(--success)' }} />
              <span>Verified Session</span>
            </div>
          )}
          <ThemeToggle />
        </div>
      </header>

      {/* Main Container */}
      <main className="main-content">
        {renderView()}
      </main>
    </>
  );
};

export default App;
