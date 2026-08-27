import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DemoGuideProvider } from './context/DemoGuideContext';
import { DashboardLayout } from './layouts/DashboardLayout';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';

// User Pages
import { UserOverview } from './pages/user/UserOverview';
import { DigitalWallet } from './pages/user/DigitalWallet';
import { UserCredentials } from './pages/user/UserCredentials';
import { SelectiveDisclosure } from './pages/user/SelectiveDisclosure';
import { DigitalAssets } from './pages/user/DigitalAssets';
import { UserActivity } from './pages/user/UserActivity';
import { SecurityCenter } from './pages/user/SecurityCenter';

// Issuer Pages
import { IssuerOverview } from './pages/issuer/IssuerOverview';
import { IssueCredential } from './pages/issuer/IssueCredential';
import { IssuedCredentials } from './pages/issuer/IssuedCredentials';
import { RevocationManagement } from './pages/issuer/RevocationManagement';

// Verifier Pages
import { VerifierOverview } from './pages/verifier/VerifierOverview';
import { VerifyCredential } from './pages/verifier/VerifyCredential';
import { VerificationRequests } from './pages/verifier/VerificationRequests';
import { VerifierAssets } from './pages/verifier/VerifierAssets';
import { VerifierAudit } from './pages/verifier/VerifierAudit';

// Common Blockchain Explorer
import { BlockchainExplorer } from './pages/blockchain/BlockchainExplorer';

export default function App() {
  return (
    <AuthProvider>
      <DemoGuideProvider>
        <Routes>
          {/* Public Landing & Auth */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Authenticated Dashboard Shell */}
          <Route element={<DashboardLayout />}>
            {/* User / Citizen Routes */}
            <Route path="/user" element={<UserOverview />} />
            <Route path="/user/wallet" element={<DigitalWallet />} />
            <Route path="/user/credentials" element={<UserCredentials />} />
            <Route path="/user/share" element={<SelectiveDisclosure />} />
            <Route path="/user/assets" element={<DigitalAssets />} />
            <Route path="/user/activity" element={<UserActivity />} />
            <Route path="/user/security" element={<SecurityCenter />} />

            {/* Issuing Authority Routes */}
            <Route path="/issuer" element={<IssuerOverview />} />
            <Route path="/issuer/issue" element={<IssueCredential />} />
            <Route path="/issuer/credentials" element={<IssuedCredentials />} />
            <Route path="/issuer/revocation" element={<RevocationManagement />} />
            <Route path="/issuer/profile" element={<SecurityCenter />} />
            <Route path="/issuer/audit" element={<UserActivity />} />

            {/* Verifier Organization Routes */}
            <Route path="/verifier" element={<VerifierOverview />} />
            <Route path="/verifier/verify" element={<VerifyCredential />} />
            <Route path="/verifier/requests" element={<VerificationRequests />} />
            <Route path="/verifier/records" element={<IssuedCredentials />} />
            <Route path="/verifier/assets" element={<VerifierAssets />} />
            <Route path="/verifier/audit" element={<VerifierAudit />} />

            {/* Blockchain Ledger Explorer */}
            <Route path="/blockchain" element={<BlockchainExplorer />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </DemoGuideProvider>
    </AuthProvider>
  );
}
