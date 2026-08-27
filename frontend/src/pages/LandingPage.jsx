import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Shield,
  Lock,
  EyeOff,
  Database,
  Award,
  Layers,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Sparkles,
  Users,
  Building2,
  FolderLock,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDemoGuide } from '../context/DemoGuideContext';

export const LandingPage = () => {
  const { switchRole } = useAuth();
  const { openGuide } = useDemoGuide();
  const navigate = useNavigate();

  const handleStartWithRole = (roleKey, path) => {
    switchRole(roleKey);
    navigate(path);
  };

  const featureCards = [
    {
      icon: Shield,
      title: 'Self-Sovereign Identity',
      desc: 'Users hold complete cryptographic ownership over their decentralized identifiers (DIDs) and personal credentials stored in a hardware-backed enclave.',
      color: 'from-blue-600 to-cyan-500'
    },
    {
      icon: Award,
      title: 'Verifiable Credentials',
      desc: 'W3C compliant tamper-evident digital certificates cryptographically signed by accredited issuers and verified against decentralized ledgers.',
      color: 'from-indigo-600 to-purple-600'
    },
    {
      icon: EyeOff,
      title: 'Selective Disclosure',
      desc: 'Prove eligibility or specific attributes without revealing unnecessary PII. Share degree & institution while keeping DOB and address 100% private.',
      color: 'from-emerald-600 to-teal-500',
      badge: 'Flagship Feature'
    },
    {
      icon: Database,
      title: 'Blockchain-Backed Trust',
      desc: 'Zero-PII on-chain anchoring. The blockchain stores only SHA-256 state hashes, public key registries, and revocation status for maximum privacy.',
      color: 'from-amber-600 to-orange-500'
    },
    {
      icon: FolderLock,
      title: 'Secure Digital Assets',
      desc: 'Granular Attribute-Based (ABAC) and Role-Based (RBAC) access controls for land titles, academic transcripts, and professional licenses.',
      color: 'from-violet-600 to-pink-600'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-brand-500 selection:text-white">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        
        {/* Glow Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-brand-500/20 blur-[130px] rounded-full pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-indigo-500/15 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Hackathon Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-mono text-slate-300 shadow-xl mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-brand-300 font-semibold">SIH 2026</span>
            <span className="text-slate-500">|</span>
            <span>SIH26125 • Bharat Electronics Limited</span>
          </div>

          {/* Main Title & Subtitle */}
          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              SecureID
            </h1>
            <p className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-brand-300 via-indigo-200 to-slate-200 bg-clip-text text-transparent">
              Self-Sovereign Identity & Digital Asset Management
            </p>
            
            {/* Tagline */}
            <div className="py-2">
              <blockquote className="inline-block text-xl sm:text-2xl font-mono text-emerald-400 font-medium bg-emerald-950/30 px-6 py-2 rounded-2xl border border-emerald-500/30 shadow-inner">
                “Prove who you are — without handing over who you are.”
              </blockquote>
            </div>

            {/* Short Explanation */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed pt-2">
              SecureID gives individuals control over their digital identity and credentials while enabling organizations to verify trusted claims securely and privately.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-brand-500/25 transition-all hover:scale-105"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => openGuide()}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm shadow-lg transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>View Interactive Demo</span>
            </button>
          </div>

        </div>
      </div>

      {/* Visual Architectural Journey Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-mono uppercase tracking-widest text-brand-400 font-semibold">
            Privacy-Preserving Trust Model
          </h2>
          <h3 className="text-2xl font-bold text-white mt-1">
            How SecureID Eliminates Centralized Identity Leaks
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Model 1: SSI Verification Triad */}
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-brand-300 font-semibold uppercase">
                1. SSI Verification Triad
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-brand-500/20 text-brand-300">
                Zero Raw PII On Ledger
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-6 text-center text-xs">
              <div className="p-4 rounded-xl bg-slate-800 border border-slate-700 space-y-2">
                <Building2 className="w-6 h-6 text-indigo-400 mx-auto" />
                <div className="font-bold text-white">1. Issuer</div>
                <p className="text-[10px] text-slate-400">Issues VC & Anchors SHA-256 Hash</p>
              </div>

              <div className="p-4 rounded-xl bg-brand-950/60 border border-brand-500/50 space-y-2 relative">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-[9px] px-2 py-0.2 rounded font-mono font-bold">
                  Wallet Enclave
                </div>
                <Users className="w-6 h-6 text-brand-400 mx-auto" />
                <div className="font-bold text-white">2. User Wallet</div>
                <p className="text-[10px] text-slate-300">Stores Full Credential Off-Chain</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-800 border border-slate-700 space-y-2">
                <Shield className="w-6 h-6 text-emerald-400 mx-auto" />
                <div className="font-bold text-white">3. Verifier</div>
                <p className="text-[10px] text-slate-400">Verifies Selective Claims & Hash</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 font-mono text-center">
              Flow: <span className="text-indigo-300">Issuer</span> → <span className="text-brand-300">User Wallet</span> → <span className="text-emerald-300">Selective Proof</span> → <span className="text-emerald-300">Verifier</span>
            </div>
          </div>

          {/* Model 2: Digital Asset Access Control */}
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-emerald-300 font-semibold uppercase">
                2. Digital Asset Access Control
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                RBAC & ABAC Policies
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-6 text-center text-xs">
              <div className="p-4 rounded-xl bg-slate-800 border border-slate-700 space-y-2">
                <Users className="w-6 h-6 text-blue-400 mx-auto" />
                <div className="font-bold text-white">Asset Owner</div>
                <p className="text-[10px] text-slate-400">Controls Permissions & Revocation</p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-500/40 space-y-2">
                <FolderLock className="w-6 h-6 text-emerald-400 mx-auto" />
                <div className="font-bold text-white">Digital Asset</div>
                <p className="text-[10px] text-slate-300">Encrypted Property & Degree Titles</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-800 border border-slate-700 space-y-2">
                <Lock className="w-6 h-6 text-amber-400 mx-auto" />
                <div className="font-bold text-white">Access Policy</div>
                <p className="text-[10px] text-slate-400">View / Verify / Transfer Rules</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 font-mono text-center">
              Flow: <span className="text-blue-300">User</span> → <span className="text-emerald-300">Digital Asset</span> → <span className="text-amber-300">Dynamic Access Control Matrix</span>
            </div>
          </div>

        </div>
      </div>

      {/* Feature Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-mono uppercase tracking-widest text-brand-400 font-semibold">
            Enterprise Capabilities
          </h2>
          <h3 className="text-3xl font-bold text-white mt-1">
            Built for National Cybersecurity & Defense Standards
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureCards.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all hover:-translate-y-1 shadow-lg group relative"
              >
                {feat.badge && (
                  <span className="absolute top-4 right-4 text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    {feat.badge}
                  </span>
                )}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feat.color} flex items-center justify-center text-white shadow-lg mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{feat.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Role Launchers */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h3 className="text-2xl font-bold text-white">Experience SecureID in 3 Roles</h3>
          <p className="text-xs text-slate-400 mt-1">Switch anytime during the hackathon evaluation.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          <div
            onClick={() => handleStartWithRole('USER', '/user')}
            className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-blue-500/30 hover:border-blue-400 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="p-2 rounded-xl bg-blue-500/20 text-blue-400">
                <Users className="w-6 h-6" />
              </span>
              <span className="text-xs font-mono text-blue-400">Deenprasath</span>
            </div>
            <h4 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
              Citizen / User &rarr;
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Store credentials, manage private keys, create selective disclosure proofs.
            </p>
          </div>

          <div
            onClick={() => handleStartWithRole('ISSUER', '/issuer')}
            className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-indigo-500/30 hover:border-indigo-400 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
                <Building2 className="w-6 h-6" />
              </span>
              <span className="text-xs font-mono text-indigo-400">Sathyabama</span>
            </div>
            <h4 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
              Issuing Authority &rarr;
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Issue verifiable credentials, anchor SHA-256 hashes to ledger, manage revocations.
            </p>
          </div>

          <div
            onClick={() => handleStartWithRole('VERIFIER', '/verifier')}
            className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-emerald-500/30 hover:border-emerald-400 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                <Shield className="w-6 h-6" />
              </span>
              <span className="text-xs font-mono text-emerald-400">ABC Tech</span>
            </div>
            <h4 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
              Verifier Organization &rarr;
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Verify selective disclosure proofs via Proof ID or QR with 100% Zero-PII disclosure.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};
