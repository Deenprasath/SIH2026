import React from 'react';
import {
  ShieldCheck,
  Lock,
  Key,
  Database,
  EyeOff,
  CheckCircle2,
  Cpu,
  Smartphone,
  ArrowDown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const SecurityCenter = () => {
  const { currentUser } = useAuth();

  const securityChecklist = [
    { title: 'Identity Status', value: '✓ Verified', desc: 'Holder DID registered in public verifiable ledger registry.', icon: ShieldCheck, status: 'emerald' },
    { title: 'Wallet Security', value: '✓ Protected', desc: 'Off-chain decentralized storage encrypted with AES-256-GCM.', icon: Lock, status: 'emerald' },
    { title: 'Private Key Enclave', value: '✓ Device Protected', desc: 'ECDSA secp256k1 keys isolated in secure hardware element (TPM 2.0).', icon: Key, status: 'emerald' },
    { title: 'Credential Integrity', value: '✓ Verified', desc: 'Tamper-evident Merkle hashes validated against anchor blocks.', icon: CheckCircle2, status: 'emerald' },
    { title: 'Blockchain Integrity', value: '✓ Verified', desc: 'Simulated RAFT/Fabric consensus ledger synchronized & validated.', icon: Database, status: 'emerald' },
    { title: 'Privacy Engine', value: '✓ Selective Disclosure Enabled', desc: 'Zero-Knowledge Proof protocol prevents unsolicited PII leakage.', icon: EyeOff, status: 'emerald' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Security & Privacy Center</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Cryptographic posture and zero-trust identity verification status.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-mono font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Security Score: 100% (Protected)</span>
        </div>
      </div>

      {/* Security Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {securityChecklist.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {item.value}
                </span>
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Security Architecture Flow Illustration */}
      <div className="bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
        
        <div className="max-w-2xl">
          <span className="text-[10px] font-mono uppercase text-brand-400 font-bold tracking-wider">
            Zero-Trust Architectural Blueprint
          </span>
          <h3 className="text-xl font-bold text-white mt-1">
            Privacy-Preserving Data Isolation Architecture
          </h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Raw PII never touches the blockchain. Verifiers receive cryptographically sound mathematical proofs without accessing complete identity records.
          </p>
        </div>

        {/* 3 Step Visual Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          
          <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700 text-center space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 mx-auto flex items-center justify-center border border-blue-500/30">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Private Data</h4>
              <p className="text-[11px] text-slate-400 mt-1">DOB, Address, Registration No</p>
            </div>
            <div className="p-2 rounded-lg bg-blue-950/60 border border-blue-500/30 text-[11px] font-mono text-blue-300">
              ↓ User Wallet (Off-Chain)
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700 text-center space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 mx-auto flex items-center justify-center border border-amber-500/30">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Credential Hash</h4>
              <p className="text-[11px] text-slate-400 mt-1">SHA-256 Digest & Revocation Bit</p>
            </div>
            <div className="p-2 rounded-lg bg-amber-950/60 border border-amber-500/30 text-[11px] font-mono text-amber-300">
              ↓ Blockchain (On-Chain)
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700 text-center space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
              <EyeOff className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Verification Proof</h4>
              <p className="text-[11px] text-slate-400 mt-1">Disclosed Claims + ZK Signature</p>
            </div>
            <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-[11px] font-mono text-emerald-300">
              ↓ Verifier (Zero PII Exposed)
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
