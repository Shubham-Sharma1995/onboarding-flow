import React from 'react';
import { useAppSelector } from '../store';
import { Stepper } from '../components/Stepper';
import { Step1Profile } from './OnboardingWizard/Step1Profile';
import { Step2Songs } from './OnboardingWizard/Step2Songs';
import { Step3Payment } from './OnboardingWizard/Step3Payment';
import { Step4Success } from './OnboardingWizard/Step4Success';

export const OnboardingWizard: React.FC = () => {
  const currentStep = useAppSelector((state) => state.onboarding.currentStep);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Profile />;
      case 2:
        return <Step2Songs />;
      case 3:
        return <Step3Payment />;
      case 4:
        return <Step4Success />;
      default:
        return <Step1Profile />;
    }
  };

  return (
    <div className="glass-card page-fade-enter-active">
      <Stepper currentStep={currentStep} />
      <div style={{ marginTop: '1.5rem' }}>{renderStep()}</div>
    </div>
  );
};
