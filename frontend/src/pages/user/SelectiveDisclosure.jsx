import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  Share2,
  ShieldCheck,
  EyeOff,
  Eye,
  CheckCircle2,
  Lock,
  Sparkles,
  ArrowRight,
  QrCode,
  Copy,
  ExternalLink,
  ShieldAlert,
  Building,
  Check,
  RotateCcw
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { VerificationAnimation } from '../../components/VerificationAnimation';
import { QRCodeModal } from '../../components/QRCodeModal';
import { StatusBadge } from '../../components/StatusBadge';

export const SelectiveDisclosure = () => {
  const { currentUser, switchRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [credentials, setCredentials] = useState([]);
  const [selectedCredentialId, setSelectedCredentialId] = useState('VC-EDU-2026-001');
  const [selectedClaims, setSelectedClaims] = useState(['degree', 'institution']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedProof, setGeneratedProof] = useState(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Incoming Request from ABC Technologies
  const verifierRequest = {
    organization: 'ABC Technologies',
    verifierDid: 'did:secureid:verifier:abc',
    request: "Verify whether the candidate holds a valid Bachelor's Degree.",
    requiredClaims: ['degree', 'institution'],
    optionalNotRequiredClaims: ['dob', 'address', 'registrationNumber', 'grade', 'specialization']
  };

  useEffect(() => {
    const fetchCreds = async () => {
      try {
        const res = await api.getCredentials({ holderDid: currentUser.did });
        if (res?.credentials && res.credentials.length > 0) {
          setCredentials(res.credentials);
          if (location.state?.credentialId) {
            setSelectedCredentialId(location.state.credentialId);
          } else {
            setSelectedCredentialId(res.credentials[0].id);
          }
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchCreds();
  }, [currentUser, location.state]);

  const activeCred = credentials.find(c => c.id === selectedCredentialId) || {
    id: 'VC-EDU-2026-001',
    title: 'Bachelor of Engineering',
    issuerName: 'Sathyabama Institute of Science and Technology',
    claims: {
      name: 'Deenprasath',
      dob: '12 January 2005',
      address: 'Chennai, Tamil Nadu',
      degree: 'B.E Computer Science and Engineering',
      institution: 'Sathyabama Institute of Science and Technology',
      registrationNumber: 'SIT2026XXXX',
      grade: 'First Class with Distinction (CGPA 9.2/10.0)',
      specialization: 'Artificial Intelligence & Distributed Systems'
    }
  };

  const handleClaimToggle = (claimKey) => {
    if (selectedClaims.includes(claimKey)) {
      setSelectedClaims(selectedClaims.filter(k => k !== claimKey));
    } else {
      setSelectedClaims([...selectedClaims, claimKey]);
    }
  };

  const handleGenerateProof = () => {
    setIsGenerating(true);
    setGeneratedProof(null);
  };

  const handlePipelineComplete = async () => {
    try {
      const res = await api.generateProof({
        credentialId: activeCred.id,
        holderDid: currentUser.did,
        verifierDid: verifierRequest.verifierDid,
        verifierName: verifierRequest.organization,
        purpose: verifierRequest.request,
        selectedClaimsKeys: selectedClaims
      });

      if (res?.proof) {
        setGeneratedProof(res.proof);
      } else {
        // Fallback local proof
        setGeneratedProof({
          proofId: 'PRF-2026-0001',
          credentialId: activeCred.id,
          holderName: currentUser.name,
          verifierName: verifierRequest.organization,
          disclosedClaims: {
            degree: activeCred.claims.degree,
            institution: activeCred.claims.institution
          },
          hiddenClaimsCount: Object.keys(activeCred.claims).length - selectedClaims.length,
          status: 'VALID',
          anchoredHash: activeCred.credentialHash || '8f72...a92c'
        });
      }

      setIsGenerating(false);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.error('Proof generation error', e);
      setIsGenerating(false);
    }
  };

  const handleTestInVerifier = () => {
    switchRole('VERIFIER');
    navigate('/verifier/verify', { state: { autoFillProofId: generatedProof?.proofId || 'PRF-2026-0001' } });
  };

  const handleCopyProofId = () => {
    navigator.clipboard.writeText(generatedProof?.proofId || 'PRF-2026-0001');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-lg shadow-brand-500/25">
            <EyeOff className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">Selective Disclosure Studio</h2>
              <span className="text-[10px] uppercase font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-semibold">
                Flagship Demo Feature
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Selectively disclose only requested claims to verifiers while keeping sensitive PII 100% confidential.
            </p>
          </div>
        </div>

        <div className="font-mono text-xs text-slate-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 self-start md:self-auto">
          Protocol: <span className="text-brand-400">Zero-Knowledge Proof (Simulated)</span>
        </div>
      </div>

      {/* Verifier Request Card */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2.5">
            <Building className="w-5 h-5 text-indigo-600" />
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Incoming Verifier Request</span>
              <h3 className="font-bold text-slate-900 text-sm">{verifierRequest.organization}</h3>
            </div>
          </div>
          <StatusBadge status="PENDING" size="sm" />
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
          <span className="font-semibold text-slate-900 block mb-1">Request Purpose:</span>
          <p className="italic text-slate-600">"{verifierRequest.request}"</p>
        </div>

        {/* Claims Selection Checklist */}
        <div>
          <h4 className="text-xs font-bold uppercase font-mono text-slate-700 mb-3 flex items-center justify-between">
            <span>Select Claims to Disclose:</span>
            <span className="text-[11px] text-slate-400 lowercase font-normal">
              ({selectedClaims.length} selected, {Object.keys(activeCred.claims).length - selectedClaims.length} protected)
            </span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {Object.keys(activeCred.claims).map((key) => {
              const isSelected = selectedClaims.includes(key);
              const isRequired = verifierRequest.requiredClaims.includes(key);

              return (
                <label
                  key={key}
                  onClick={() => handleClaimToggle(key)}
                  className={`flex items-center justify-between p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-brand-50/80 border-brand-300 text-brand-900 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100/80'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 border-slate-300 cursor-pointer"
                    />
                    <div>
                      <span className="font-semibold capitalize block">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </span>
                      {isRequired && (
                        <span className="text-[10px] text-brand-600 font-mono">Required Claim</span>
                      )}
                    </div>
                  </div>

                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${isSelected ? 'bg-brand-200 text-brand-800' : 'bg-slate-200 text-slate-600'}`}>
                    {isSelected ? 'DISCLOSE' : 'HIDE'}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* SIDE-BY-SIDE COMPARISON */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LEFT: FULL CREDENTIAL */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 space-y-4 relative">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <Eye className="w-4 h-4 text-slate-600" />
              <h4 className="font-bold text-sm text-slate-900 uppercase font-mono">
                LEFT: FULL CREDENTIAL
              </h4>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
              In User Wallet
            </span>
          </div>

          <div className="space-y-2 text-xs divide-y divide-slate-100">
            {Object.entries(activeCred.claims).map(([key, val]) => (
              <div key={key} className="pt-2 flex items-center justify-between">
                <span className="text-slate-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                <span className="font-semibold text-slate-800 font-mono text-right">{String(val)}</span>
              </div>
            ))}
          </div>

          <div className="p-2.5 rounded-lg bg-slate-100 text-[11px] text-slate-600 text-center font-mono">
            Contains 100% of Raw PII (Full Identity & Academic Profile)
          </div>
        </div>

        {/* RIGHT: SHARED PROOF */}
        <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-xl p-5 space-y-4 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="flex items-center justify-between border-b border-slate-800 pb-3 relative z-10">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <h4 className="font-bold text-sm text-emerald-300 uppercase font-mono">
                RIGHT: SHARED PROOF
              </h4>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              Only Disclosed Claims
            </span>
          </div>

          <div className="space-y-2.5 text-xs relative z-10 divide-y divide-slate-800">
            {selectedClaims.map((key) => (
              <div key={key} className="pt-2.5 flex items-center justify-between">
                <span className="text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                <span className="font-mono font-bold text-emerald-300 text-right">
                  {String(activeCred.claims[key] || 'Verified')}
                </span>
              </div>
            ))}

            {selectedClaims.length === 0 && (
              <div className="py-6 text-center text-slate-500 italic">
                No claims selected yet. Choose at least one claim above.
              </div>
            )}
          </div>

          {/* Hidden / Redacted Fields List */}
          <div className="pt-3 border-t border-slate-800 relative z-10">
            <div className="text-[11px] text-slate-400 mb-1.5 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Hidden & Redacted from Verifier:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(activeCred.claims)
                .filter(k => !selectedClaims.includes(k))
                .map(k => (
                  <span
                    key={k}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 line-through border border-slate-700/60"
                  >
                    {k.replace(/([A-Z])/g, ' $1')}
                  </span>
                ))}
            </div>
          </div>

          {/* Privacy Protected Banner */}
          <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-center space-y-0.5 relative z-10">
            <div className="font-bold text-xs uppercase tracking-wider text-emerald-400">
              🛡️ Privacy Protected
            </div>
            <div className="text-[11px] text-emerald-200">
              “Only the requested information was shared.”
            </div>
          </div>
        </div>

      </div>

      {/* Generate Proof Trigger Section */}
      {!isGenerating && !generatedProof && (
        <div className="flex justify-center pt-2">
          <button
            onClick={handleGenerateProof}
            disabled={selectedClaims.length === 0}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 via-indigo-600 to-emerald-600 hover:from-brand-500 hover:to-emerald-500 text-white font-bold text-sm shadow-xl shadow-brand-500/25 flex items-center gap-2.5 transition-all hover:scale-105 disabled:opacity-50 disabled:pointer-events-none"
          >
            <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            <span>Generate Proof</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Verification Animation Pipeline */}
      {isGenerating && (
        <div className="max-w-2xl mx-auto py-4">
          <VerificationAnimation onComplete={handlePipelineComplete} durationMs={2500} />
        </div>
      )}

      {/* SUCCESSFUL PROOF GENERATED RESULT BOX */}
      {generatedProof && !isGenerating && (
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 border-2 border-emerald-500/50 rounded-3xl p-6 sm:p-8 text-white shadow-2xl space-y-6 animate-in fade-in zoom-in-95">
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                  ✓ Cryptographic Success
                </span>
                <h3 className="text-xl font-bold text-white">
                  PROOF GENERATED SUCCESSFULLY
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <StatusBadge status="VALID" size="lg" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <span className="text-slate-400 block mb-1">Proof ID:</span>
              <div className="text-brand-300 font-bold text-sm truncate">{generatedProof.proofId || 'PRF-2026-0001'}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <span className="text-slate-400 block mb-1">Status:</span>
              <div className="text-emerald-400 font-bold text-sm">VALID</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <span className="text-slate-400 block mb-1">Disclosed Claims:</span>
              <div className="text-white font-bold text-sm">{selectedClaims.length} Claims</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <span className="text-slate-400 block mb-1">Confidential Claims:</span>
              <div className="text-emerald-400 font-bold text-sm">{generatedProof.hiddenClaimsCount || 6} Kept Private</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
            <div className="flex gap-2">
              <button
                onClick={handleCopyProofId}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Proof ID Copied!' : 'Copy Proof ID'}</span>
              </button>

              <button
                onClick={() => setQrModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-colors"
              >
                <QrCode className="w-4 h-4 text-brand-400" />
                <span>Show QR Code</span>
              </button>
            </div>

            <button
              onClick={handleTestInVerifier}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all hover:scale-105"
            >
              <span>Test Proof in Verifier Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

      {/* QR Code Modal */}
      <QRCodeModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        proofId={generatedProof?.proofId || 'PRF-2026-0001'}
        title="Selective Disclosure Proof QR"
      />

    </div>
  );
};
