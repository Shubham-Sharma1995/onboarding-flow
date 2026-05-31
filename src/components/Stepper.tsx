import React from 'react';
import { Check } from 'lucide-react';

interface StepperProps {
  currentStep: number; // 1, 2, 3, 4
}

export const Stepper: React.FC<StepperProps> = ({ currentStep }) => {
  const steps = [
    { label: 'Profile' },
    { label: 'Songs List' },
    { label: 'Payment' },
    { label: 'Success' },
  ];

  // Calculate percentage for progress line fill
  const getProgressPercentage = () => {
    if (currentStep <= 1) return 0;
    if (currentStep === 2) return 33.33;
    if (currentStep === 3) return 66.66;
    return 100;
  };

  return (
    <div className="stepper-container" aria-label="Onboarding Progress">
      {/* Background line */}
      <div className="stepper-progress-line" aria-hidden="true">
        <div
          className="stepper-progress-line-fill"
          style={{ width: `${getProgressPercentage()}%` }}
        ></div>
      </div>

      {steps.map((step, idx) => {
        const stepNum = idx + 1;
        const isActive = currentStep === stepNum;
        const isCompleted = currentStep > stepNum;

        let statusClass = '';
        if (isActive) statusClass = 'active';
        else if (isCompleted) statusClass = 'completed';

        return (
          <div key={idx} className={`step-node ${statusClass}`}>
            <div className="step-circle">
              {isCompleted ? (
                <Check size={16} strokeWidth={3} />
              ) : (
                <span>{stepNum}</span>
              )}
            </div>
            <span className="step-label">{step.label}</span>
          </div>
        );
      })}
    </div>
  );
};
