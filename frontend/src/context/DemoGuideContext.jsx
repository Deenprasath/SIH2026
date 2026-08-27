import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const DemoGuideContext = createContext();

export const DEMO_STEPS = [
  {
    step: 1,
    title: 'Step 1: Issuer Logs In',
    role: 'ISSUER',
    path: '/issuer',
    description: 'Switch to the accredited Issuing Authority (Sathyabama Institute of Science and Technology).',
    actionText: 'Go to Issuer Dashboard'
  },
  {
    step: 2,
    title: 'Step 2: Issue Degree Credential',
    role: 'ISSUER',
    path: '/issuer/issue',
    description: 'Create a new Degree Credential for citizen Deenprasath including both public and private fields.',
    actionText: 'Open Credential Issuance Form'
  },
  {
    step: 3,
    title: 'Step 3: Blockchain Hash Anchoring',
    role: 'ISSUER',
    path: '/blockchain',
    description: 'Observe the SHA-256 hash and digital signature anchored to a new block on the simulated ledger with ZERO raw PII.',
    actionText: 'View Blockchain Explorer'
  },
  {
    step: 4,
    title: 'Step 4 & 5: Citizen Digital Wallet',
    role: 'USER',
    path: '/user/wallet',
    description: 'Log in as Deenprasath and view the newly issued Verifiable Credential stored in your private local wallet.',
    actionText: 'Switch to User Wallet'
  },
  {
    step: 6,
    title: 'Step 6: Verifier Requests Verification',
    role: 'VERIFIER',
    path: '/verifier/requests',
    description: 'ABC Technologies sends a verification request asking ONLY to confirm if the candidate holds a valid degree.',
    actionText: 'Switch to Verifier Portal'
  },
  {
    step: 7,
    title: 'Step 7: Citizen Receives Request',
    role: 'USER',
    path: '/user/share',
    description: 'Deenprasath opens the Selective Disclosure Studio and selects the pending request from ABC Technologies.',
    actionText: 'Open Selective Disclosure Studio'
  },
  {
    step: 8,
    title: 'Step 8 & 9: Selective Disclosure & Proof Generation',
    role: 'USER',
    path: '/user/share',
    description: 'Citizen selects ONLY Degree & Institution. DOB, Address, and Registration No remain hidden. Click Generate Proof (PRF-2026-0001).',
    actionText: 'Generate Privacy-Preserving Proof'
  },
  {
    step: 10,
    title: 'Step 10 & 11: Verifier Verifies Proof',
    role: 'VERIFIER',
    path: '/verifier/verify',
    description: 'Switch back to Verifier. Paste Proof ID PRF-2026-0001 or scan QR code and click Verify Proof.',
    actionText: 'Open Proof Verifier'
  },
  {
    step: 12,
    title: 'Step 12 & 13: Zero-PII Cryptographic Validation',
    role: 'VERIFIER',
    path: '/verifier/verify',
    description: 'Verifier receives valid status, issuer signature confirmation, and block verification, with 100% of sensitive PII masked.',
    actionText: 'Inspect Verified Claims'
  },
  {
    step: 14,
    title: 'Step 14: Immutable Audit Trail',
    role: 'VERIFIER',
    path: '/verifier/audit',
    description: 'Review the cryptographic audit log proving verification occurred without exposing raw personal data.',
    actionText: 'View Audit Logs'
  }
];

export const DemoGuideProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const { switchRole } = useAuth();
  const navigate = useNavigate();

  const openGuide = (stepIdx = null) => {
    if (stepIdx !== null) setCurrentStepIndex(stepIdx);
    setIsOpen(true);
  };

  const closeGuide = () => setIsOpen(false);

  const goToStep = (index) => {
    if (index >= 0 && index < DEMO_STEPS.length) {
      setCurrentStepIndex(index);
      const step = DEMO_STEPS[index];
      if (step.role) switchRole(step.role);
      if (step.path) navigate(step.path);
    }
  };

  const nextStep = () => {
    if (currentStepIndex < DEMO_STEPS.length - 1) {
      goToStep(currentStepIndex + 1);
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      goToStep(currentStepIndex - 1);
    }
  };

  return (
    <DemoGuideContext.Provider
      value={{
        isOpen,
        openGuide,
        closeGuide,
        currentStepIndex,
        currentStep: DEMO_STEPS[currentStepIndex],
        allSteps: DEMO_STEPS,
        goToStep,
        nextStep,
        prevStep
      }}
    >
      {children}
    </DemoGuideContext.Provider>
  );
};

export const useDemoGuide = () => useContext(DemoGuideContext);
