import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, User, Building2, Building, ArrowRight, KeyRound, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage = () => {
  const { switchRole, roles } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (roleKey) => {
    switchRole(roleKey);
    if (roleKey === 'USER') navigate('/user');
    else if (roleKey === 'ISSUER') navigate('/issuer');
    else if (roleKey === 'VERIFIER') navigate('/verifier');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 text-white relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-brand-600/15 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto w-full relative z-10">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-mono mb-4">
            <KeyRound className="w-3.5 h-3.5" />
            <span>Interactive Demo Authentication</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            Select Your Role to Enter SecureID
          </h2>
          <p className="text-sm text-slate-400 mt-2 max-w-lg mx-auto">
            Choose any stakeholder to explore the Self-Sovereign Identity lifecycle. No password required for this MVP prototype.
          </p>
        </div>

        {/* 3 Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 1. Citizen / User */}
          <div className="bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-4 border border-blue-500/30 group-hover:scale-105 transition-transform">
                <User className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-blue-400 uppercase font-bold tracking-wider">Role 1</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded font-mono">Ready</span>
              </div>
              <h3 className="text-lg font-bold text-white">Citizen / User</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Demo as <strong className="text-slate-200">Deenprasath</strong>. Hold credentials in your digital wallet and generate privacy-preserving proofs.
              </p>

              <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-400 font-mono">
                <div>DID: <span className="text-slate-300">did:secureid:user:12345</span></div>
                <div>Storage: <span className="text-emerald-400">Device Enclave</span></div>
              </div>
            </div>

            <button
              onClick={() => handleLogin('USER')}
              className="mt-6 w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all"
            >
              <span>Login as User</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 2. Issuing Authority */}
          <div className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4 border border-indigo-500/30 group-hover:scale-105 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold tracking-wider">Role 2</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded font-mono">Accredited</span>
              </div>
              <h3 className="text-lg font-bold text-white">Issuing Authority</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Demo as <strong className="text-slate-200">Sathyabama Institute</strong>. Issue tamper-evident credentials and anchor SHA-256 hashes to the ledger.
              </p>

              <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-400 font-mono">
                <div>DID: <span className="text-slate-300">did:secureid:issuer:sathyabama</span></div>
                <div>Status: <span className="text-indigo-400">NAAC A++ Accredited</span></div>
              </div>
            </div>

            <button
              onClick={() => handleLogin('ISSUER')}
              className="mt-6 w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 transition-all"
            >
              <span>Login as Issuer</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 3. Verifier / Organization */}
          <div className="bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 border border-emerald-500/30 group-hover:scale-105 transition-transform">
                <Building className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-wider">Role 3</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded font-mono">Authorized</span>
              </div>
              <h3 className="text-lg font-bold text-white">Verifier / Organization</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Demo as <strong className="text-slate-200">ABC Technologies</strong>. Verify proof IDs and scan QR codes with Zero-PII exposure.
              </p>

              <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-400 font-mono">
                <div>DID: <span className="text-slate-300">did:secureid:verifier:abc</span></div>
                <div>Method: <span className="text-emerald-400">Proof ID / QR Scan</span></div>
              </div>
            </div>

            <button
              onClick={() => handleLogin('VERIFIER')}
              className="mt-6 w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all"
            >
              <span>Login as Verifier</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
