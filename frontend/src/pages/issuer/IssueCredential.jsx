import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  PlusCircle,
  Building2,
  ShieldCheck,
  Award,
  Lock,
  CheckCircle2,
  ArrowRight,
  Database,
  Sparkles,
  Layers,
  Copy,
  Check
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../../components/StatusBadge';

export const IssueCredential = () => {
  const { currentUser, switchRole } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    holderName: 'Deenprasath',
    holderDid: 'did:secureid:user:12345',
    type: 'Degree Credential',
    institution: 'Sathyabama Institute of Science and Technology',
    degree: 'B.E Computer Science and Engineering',
    issueDate: '2026-08-15',
    expiryDate: 'PERMANENT',
    // Optional Private Fields
    dob: '12 January 2005',
    address: 'Chennai, Tamil Nadu, India',
    registrationNumber: 'SIT2026XXXX',
    grade: 'First Class with Distinction (CGPA 9.2/10.0)',
    specialization: 'Artificial Intelligence & Distributed Systems'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [issuedResult, setIssuedResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleIssue = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const claims = {
        name: formData.holderName,
        dob: formData.dob,
        address: formData.address,
        degree: formData.degree,
        institution: formData.institution,
        registrationNumber: formData.registrationNumber,
        grade: formData.grade,
        specialization: formData.specialization
      };

      const payload = {
        holderName: formData.holderName,
        holderDid: formData.holderDid,
        issuerDid: currentUser.did,
        issuerName: currentUser.name,
        type: formData.type,
        title: formData.degree,
        category: 'Education',
        claims,
        expiresAt: formData.expiryDate
      };

      const res = await api.issueCredential(payload);

      if (res?.success) {
        setIssuedResult(res);
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    } catch (err) {
      console.error('Issuance failed:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleViewInWallet = () => {
    switchRole('USER');
    navigate('/user/wallet');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Issue Verifiable Credential</h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Sign with Issuer ECDSA Key and Anchor Cryptographic State Hash to the Ledger.
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex text-[10px] font-mono uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2.5 py-1 rounded-full font-semibold">
          Authority: {currentUser.name}
        </span>
      </div>

      {/* Issuance Form */}
      {!issuedResult ? (
        <form onSubmit={handleIssue} className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          
          <div>
            <h3 className="text-sm font-bold uppercase font-mono text-slate-700 flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
              <Award className="w-4 h-4 text-indigo-600" />
              <span>1. Credential & Holder Parameters</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Holder Full Name</label>
                <input
                  type="text"
                  name="holderName"
                  value={formData.holderName}
                  onChange={handleChange}
                  required
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Holder DID</label>
                <input
                  type="text"
                  name="holderDid"
                  value={formData.holderDid}
                  onChange={handleChange}
                  required
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none font-mono text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Credential Type</label>
                <input
                  type="text"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Degree / Qualification</label>
                <input
                  type="text"
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  required
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Issuing Institution</label>
                <input
                  type="text"
                  name="institution"
                  value={formData.institution}
                  onChange={handleChange}
                  required
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Validity / Expiry</label>
                <input
                  type="text"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleChange}
                  required
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Optional Private Fields (stored in wallet off-chain) */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold uppercase font-mono text-slate-700 flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-600" />
                <span>2. Encrypted Private Claims (Off-Chain Enclave)</span>
              </h3>
              <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-semibold">
                Protected via Selective Disclosure
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Date of Birth</label>
                <input
                  type="text"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Registration / Roll Number</label>
                <input
                  type="text"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none font-mono text-slate-800"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-slate-700 font-semibold mb-1">Address / Permanent Residence</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{isSubmitting ? 'Computing Hash & Anchoring Block...' : 'Issue Credential & Anchor on Ledger'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </form>
      ) : (
        /* ISSUANCE SUCCESS DISPLAY */
        <div className="bg-slate-900 border-2 border-emerald-500/60 rounded-3xl p-6 sm:p-8 text-white shadow-2xl space-y-6 animate-in fade-in zoom-in-95">
          
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold tracking-wider">
                  ✓ Operation Confirmed
                </span>
                <h3 className="text-xl font-bold text-white">
                  Credential Issued Successfully
                </h3>
              </div>
            </div>

            <StatusBadge status="CONFIRMED" size="lg" />
          </div>

          {/* Crucial Banner for Hackathon Demo */}
          <div className="p-3 rounded-xl bg-slate-950 border border-brand-500/40 text-brand-300 text-xs font-mono flex items-center gap-2">
            <Database className="w-4 h-4 text-brand-400 shrink-0" />
            <span>SIMULATED BLOCKCHAIN RECORD – MVP (Ready for Hyperledger Fabric integration)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
              <span className="text-slate-400">Credential ID:</span>
              <div className="text-brand-300 font-bold text-sm truncate">
                {issuedResult.credential?.id || 'VC-EDU-2026-002'}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
              <span className="text-slate-400">Blockchain Transaction:</span>
              <div className="text-emerald-400 font-bold text-sm truncate">
                {issuedResult.transaction?.txId || 'TX-9A83F2'}
              </div>
            </div>

            <div className="sm:col-span-2 p-4 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
              <span className="text-slate-400">SHA-256 State Hash:</span>
              <div className="text-slate-200 text-xs break-all">
                {issuedResult.credential?.credentialHash || '8f72a9c4b12093847291a823f9012a9c38192837461928374621'}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
              <span className="text-slate-400">Block Height:</span>
              <div className="text-white font-bold text-sm">
                Block #{issuedResult.block?.index || 1025}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
              <span className="text-slate-400">Status:</span>
              <div className="text-emerald-400 font-bold text-sm">
                ANCHORED ON BLOCKCHAIN
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
            <button
              onClick={() => setIssuedResult(null)}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
            >
              Issue Another Credential
            </button>

            <button
              onClick={handleViewInWallet}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all hover:scale-105"
            >
              <span>Switch to User Wallet & View Credential</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
