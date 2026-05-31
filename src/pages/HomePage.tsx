import React from 'react';
import { RotateCcw, User, Mail, Calendar, Heart } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store';
import { resetOnboarding } from '../features/onboardingSlice';
import { logout } from '../features/authSlice';
import { CardVisualizer } from '../components/CardVisualizer';

export const HomePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const onboardingState = useAppSelector((state) => state.onboarding);
  const authUsername = useAppSelector((state) => state.auth.username);
  const { profile, songs, payment } = onboardingState;

  const handleReset = () => {
    dispatch(resetOnboarding());
    dispatch(logout());
  };

  const validSongs = songs.filter((s) => s.trim() !== '');

  return (
    <div className="glass-card page-fade-enter-active" style={{ maxWidth: '800px', width: '100%' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '2.25rem', marginBottom: '0.5rem', fontFamily: 'var(--font-title)' }}>
          Welcome Home, {profile.name || authUsername || 'User'}!
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Your onboarding is complete. Explore your customized dashboard.
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Profile Card Section */}
        <div className="dashboard-section">
          <div className="dashboard-profile-header">
            {profile.profilePicture ? (
              <img
                src={profile.profilePicture}
                alt={profile.name}
                className="dashboard-avatar"
              />
            ) : (
              <div
                className="dashboard-avatar"
                style={{
                  background: 'var(--input-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-muted)',
                }}
              >
                <User size={32} />
              </div>
            )}
            <div>
              <h3 style={{ fontSize: '1.25rem' }}>{profile.name || 'Anonymous User'}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Personal Profile</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
              <Mail size={16} style={{ color: 'var(--accent-color)' }} />
              <span>{profile.email || 'No email specified'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
              <Calendar size={16} style={{ color: 'var(--accent-color)' }} />
              <span>{profile.age ? `${profile.age} years old` : 'Age not specified'}</span>
            </div>
          </div>
        </div>

        {/* Favorite Music Section */}
        <div className="dashboard-section" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Heart size={18} fill="var(--error)" stroke="var(--error)" /> Favorite Music
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>
              Your top selections saved in your preferences.
            </p>

            <div className="song-chip-list">
              {validSongs.length > 0 ? (
                validSongs.map((song, idx) => (
                  <span key={idx} className="song-chip">
                    {song}
                  </span>
                ))
              ) : (
                <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontStyle: 'italic' }}>
                  No songs added.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Payment details displaying actual card visualizer in non-editable form */}
      <div
        className="dashboard-section"
        style={{
          marginTop: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
        }}
      >
        <div style={{ alignSelf: 'flex-start', width: '100%' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '0.25rem' }}>Billing Details</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            Your default payment card details are visualized below.
          </p>
        </div>

        <div style={{ width: '100%', maxWidth: '340px' }}>
          <CardVisualizer
            cardNumber={payment.cardNumber}
            cardHolderName={profile.name}
            expiryDate={payment.expiryDate}
            cvv={payment.cvv}
            isFlipped={false}
          />
        </div>
      </div>

      {/* Bottom Reset Actions */}
      <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center' }}>
        <button
          onClick={handleReset}
          className="btn btn-secondary"
          style={{
            borderColor: 'var(--error)',
            color: 'var(--error)',
            background: 'transparent',
          }}
        >
          <RotateCcw size={18} /> Reset Onboarding & Log Out
        </button>
      </div>
    </div>
  );
};
