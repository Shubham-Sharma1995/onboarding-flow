import React from 'react';
import { ArrowRight, Music, User, CreditCard } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store';
import { completeOnboarding } from '../../features/onboardingSlice';

export const Step4Success: React.FC = () => {
  const dispatch = useAppDispatch();
  const onboardingState = useAppSelector((state) => state.onboarding);
  const { profile, songs, payment } = onboardingState;

  // Redacted card number for display
  const getRedactedCard = (num: string) => {
    const clean = num.replace(/\s+/g, '');
    if (clean.length < 4) return '••••';
    return `•••• •••• •••• ${clean.substring(clean.length - 4)}`;
  };

  const handleFinish = () => {
    dispatch(completeOnboarding());
  };

  return (
    <div className="page-fade-enter-active" style={{ textAlign: 'center' }}>
      {/* Checkmark Animation Container */}
      <div className="success-checkmark-wrapper">
        <div className="success-circle-outline">
          <svg
            className="success-icon-svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Congratulations!</h3>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.95rem' }}>
        Hey {profile.name}, your profile has been successfully set up and is ready to go.
      </p>

      {/* Profile summary card */}
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          padding: '1.25rem',
          textAlign: 'left',
          marginBottom: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          Profile Overview
        </h4>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {profile.profilePicture && (
            <img
              src={profile.profilePicture}
              alt="Profile avatar"
              style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
            />
          )}
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <User size={14} style={{ color: 'var(--accent-color)' }} /> {profile.name} ({profile.age} years)
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{profile.email}</div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.85rem',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-secondary)' }}>
            <Music size={14} /> Favorite Tracks:
          </div>
          <div style={{ fontWeight: 600 }}>{songs.filter((s) => s.trim() !== '').length} songs</div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.85rem',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-secondary)' }}>
            <CreditCard size={14} /> Billing Card:
          </div>
          <div style={{ fontFamily: 'monospace', fontWeight: 600 }}>
            {getRedactedCard(payment.cardNumber)}
          </div>
        </div>
      </div>

      <div className="button-row">
        <button type="button" className="btn btn-primary" onClick={handleFinish}>
          Go to Home Page <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
