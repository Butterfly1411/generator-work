'use client';

import { useState, useEffect } from 'react';
import Joyride, { CallBackProps, STATUS, Step } from 'react-joyride';
import Confetti from 'react-confetti';

interface OnboardingTourProps {
  isFirstVisit: boolean;
  onComplete: () => void;
}

const OnboardingTour = ({ isFirstVisit, onComplete }: OnboardingTourProps) => {
  const [runTour, setRunTour] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isFirstVisit) {
      setTimeout(() => setRunTour(true), 1000);
    }
  }, [isFirstVisit]);

  const steps: Step[] = [
    {
      target: 'body',
      content: (
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-heading">
            Welcome to Landing Page Builder! 🚀
          </h2>
          <p className="text-body-foreground">
            Let's take a quick tour to help you create amazing landing pages in minutes.
          </p>
        </div>
      ),
      placement: 'center',
      disableBeacon: true,
    },
    {
      target: '[data-tour="template-selector"]',
      content: 'Choose from professional templates designed for different industries and styles.',
      placement: 'right',
    },
    {
      target: '[data-tour="basic-info"]',
      content: 'Start by entering your company details and primary message.',
      placement: 'right',
    },
    {
      target: '[data-tour="layout-variants"]',
      content: 'Customize your navbar and hero section with different layout variants.',
      placement: 'right',
    },
    {
      target: '[data-tour="sections-control"]',
      content: 'Enable or disable sections to build exactly what you need.',
      placement: 'right',
    },
    {
      target: '[data-tour="preview-area"]',
      content: 'See real-time preview of your landing page as you make changes.',
      placement: 'left',
    },
    {
      target: '[data-tour="ai-suggestions"]',
      content: 'Get AI-powered content suggestions to enhance your landing page.',
      placement: 'right',
    },
    {
      target: '[data-tour="export-buttons"]',
      content: 'Export your landing page as HTML or React components when ready.',
      placement: 'top',
    },
  ];

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status } = data;
    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED];

    if (finishedStatuses.includes(status)) {
      setRunTour(false);
      setShowConfetti(true);
      setTimeout(() => {
        setShowConfetti(false);
        onComplete();
      }, 4000);
    }
  };

  return (
    <>
      <Joyride
        steps={steps}
        run={runTour}
        continuous
        showProgress
        showSkipButton
        callback={handleJoyrideCallback}
        styles={{
          options: {
            primaryColor: '#F97316',
            zIndex: 10000,
          },
          tooltip: {
            borderRadius: 12,
            padding: 20,
          },
          buttonNext: {
            backgroundColor: '#F97316',
            borderRadius: 8,
            padding: '10px 20px',
          },
          buttonBack: {
            marginRight: 10,
            color: '#6B7280',
          },
        }}
        locale={{
          back: 'Back',
          close: 'Close',
          last: 'Finish',
          next: 'Next',
          skip: 'Skip Tour',
        }}
      />
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
          gravity={0.3}
        />
      )}
    </>
  );
};

export default OnboardingTour;