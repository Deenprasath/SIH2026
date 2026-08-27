import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Search,
  QrCode,
  Upload,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Building,
  Key,
  Database,
  Lock,
  EyeOff,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  HelpCircle
} from 'lucide-react';
import { api } from '../../services/api';
import { VerificationAnimation } from '../../components/VerificationAnimation';
import { StatusBadge } from '../../components/StatusBadge';

export const VerifyCredential = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('PROOF_ID'); // 'PROOF_ID' | 'SCAN_QR' | 'UPLOAD'
  const [proofIdInput, setProofIdInput] = useState('PRF-2026-0001');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    if (location.state?.autoFillProofId) {
      setProofIdInput(location.state.autoFillProofId);
      // Auto-trigger verification if passed from selective disclosure
      triggerVerification(location.state.autoFillProofId);
    }
  }, [location.state]);

  const triggerVerification = async (targetId = proofIdInput) => {
    if (!targetId) return;
    setIsVerifying(true);
    setVerificationResult(null);
    setErrorMsg(null);
  };

  const handlePipelineComplete = async () => {
    try {
      const res = await api.verifyProof(proofIdInput);
      if (res?.success) {
        setVerificationResult(res.proof);
      } else {
        setErrorMsg(res?.message || 'Verification failed: Invalid proof or revoked credential.');
      }
    } catch (err) {
      setErrorMsg('Failed to reach blockchain ledger for verification.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">Verify Credential Proof</h2>
              <span className="text-[10px] uppercase font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-semibold">
                Zero-PII Mode
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Verify selective disclosure proofs directly against the simulated blockchain state hash.
            </p>
          </div>
        </div>

        <div className="text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 self-start md:self-auto">
          Verifier: <span className="text-emerald-400 font-semibold">ABC Technologies</span>
        </div>
      </div>

      {/* Input Options Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-5">
        
        {/* Tab Buttons */}
        <div className="flex items-center space-x-2 border-b border-slate-200 pb-3 text-xs">
          <button
            onClick={() => setActiveTab('PROOF_ID')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold transition-all ${
              activeTab === 'PROOF_ID'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Enter Proof ID</span>
          </button>

          <button
            onClick={() => setActiveTab('SCAN_QR')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold transition-all ${
              activeTab === 'SCAN_QR'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Scan QR Code</span>
          </button>

          <button
            onClick={() => setActiveTab('UPLOAD')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold transition-all ${
              activeTab === 'UPLOAD'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Proof JSON</span>
          </button>
        </div>

        {/* Tab 1: Enter Proof ID */}
        {activeTab === 'PROOF_ID' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase font-mono text-slate-700 mb-1.5">
                Proof Identifier
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={proofIdInput}
                  onChange={(e) => setProofIdInput(e.target.value)}
                  placeholder="e.g. PRF-2026-0001"
                  className="flex-1 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  onClick={() => triggerVerification(proofIdInput)}
                  disabled={!proofIdInput || isVerifying}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-emerald-500/20 flex items-center gap-2 transition-all hover:scale-105"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify Proof</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
              <span>Quick Test Proofs:</span>
              <button
                onClick={() => {
                  setProofIdInput('PRF-2026-0001');
                  triggerVerification('PRF-2026-0001');
                }}
                className="underline text-brand-600 hover:text-brand-700"
              >
                PRF-2026-0001 (Degree Valid)
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Scan QR Code Placeholder */}
        {activeTab === 'SCAN_QR' && (
          <div className="p-8 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-200 text-slate-600 flex items-center justify-center mx-auto">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">QR Code Camera Scanner</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Point mobile or webcam at citizen wallet QR code to automatically parse Proof ID.
              </p>
            </div>
            <button
              onClick={() => {
                setActiveTab('PROOF_ID');
                setProofIdInput('PRF-2026-0001');
                triggerVerification('PRF-2026-0001');
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
            >
              Simulate Instant QR Scan (PRF-2026-0001)
            </button>
          </div>
        )}

        {/* Tab 3: Upload Proof */}
        {activeTab === 'UPLOAD' && (
          <div className="p-8 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-200 text-slate-600 flex items-center justify-center mx-auto">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">Drop W3C JSON-LD Proof File</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Select .json proof generated by the citizen wallet enclave.
              </p>
            </div>
            <button
              onClick={() => {
                setActiveTab('PROOF_ID');
                setProofIdInput('PRF-2026-0001');
                triggerVerification('PRF-2026-0001');
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
            >
              Load Sample Proof File
            </button>
          </div>
        )}

      </div>

      {/* Verification Animation Pipeline */}
      {isVerifying && (
        <div className="py-2">
          <VerificationAnimation onComplete={handlePipelineComplete} durationMs={2200} />
        </div>
      )}

      {/* Error State */}
      {errorMsg && !isVerifying && (
        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-3 animate-in fade-in">
          <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
          <div>
            <span className="font-bold block text-sm">Verification Failed</span>
            <span className="text-xs">{errorMsg}</span>
          </div>
        </div>
      )}

      {/* VERIFIED CREDENTIAL RESULT DISPLAY (Strict Zero-PII Compliance) */}
      {verificationResult && !isVerifying && (
        <div className="bg-slate-900 border-2 border-emerald-500/60 rounded-3xl p-6 sm:p-8 text-white shadow-2xl space-y-6 animate-in fade-in zoom-in-95">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold tracking-widest">
                  ✓ VERIFICATION CONFIRMED
                </span>
                <h3 className="text-xl font-bold text-white">
                  ✓ VALID CREDENTIAL
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <StatusBadge status="VALID" size="lg" />
            </div>
          </div>

          {/* Core Verified Claims (Disclosed ONLY) */}
          <div className="bg-slate-850 rounded-2xl border border-slate-700/80 p-5 space-y-4">
            <h4 className="text-xs font-mono uppercase font-bold text-slate-400 tracking-wider">
              Disclosed & Cryptographically Verified Claims:
            </h4>

            <div className="space-y-2 text-xs divide-y divide-slate-800">
              <div className="pt-2 flex items-center justify-between">
                <span className="text-slate-400">Holder:</span>
                <span className="font-bold text-white font-mono text-sm">{verificationResult.holderName || 'Deenprasath'}</span>
              </div>

              {verificationResult.disclosedClaims && Object.entries(verificationResult.disclosedClaims).map(([k, v]) => (
                <div key={k} className="pt-2 flex items-center justify-between">
                  <span className="text-slate-400 capitalize">{k.replace(/([A-Z])/g, ' $1')}:</span>
                  <span className="font-bold text-emerald-300 font-mono text-sm text-right">{String(v)}</span>
                </div>
              ))}

              <div className="pt-2 flex items-center justify-between">
                <span className="text-slate-400">Issuer:</span>
                <span className="font-bold text-white font-mono text-right">{verificationResult.issuerName || 'Sathyabama Institute of Science and Technology'}</span>
              </div>
            </div>
          </div>

          {/* Cryptographic Ledger & Signature Integrity */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
              <span className="text-slate-400">Credential Status:</span>
              <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> VALID
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
              <span className="text-slate-400">Issuer Signature:</span>
              <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> VALID (ECDSA)
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
              <span className="text-slate-400">Blockchain Record:</span>
              <div className="text-brand-300 font-bold flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" /> VERIFIED (Block #{verificationResult.blockNumber || 1024})
              </div>
            </div>
          </div>

          {/* PROMINENT PRIVACY PROTECTION BANNER */}
          <div className="p-4 rounded-2xl bg-emerald-950/70 border-2 border-emerald-500/50 text-emerald-200 text-xs flex items-start gap-3.5">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
              <EyeOff className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-emerald-300 text-sm block mb-1">
                Selective disclosure protected the user's private information.
              </span>
              <p className="text-[11px] text-emerald-200/90 leading-relaxed">
                Notice: Private personal fields (Date of Birth, Home Address, Registration Number, Phone Number) were NEVER exposed or transmitted to this organization. The cryptographic signature validates degree legitimacy without revealing confidential citizen PII.
              </p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
