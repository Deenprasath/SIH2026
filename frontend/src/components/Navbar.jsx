import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Shield, ShieldAlert, Cpu, Sparkles, User, Building2, Building, ChevronDown, Check, ExternalLink, HelpCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDemoGuide } from '../context/DemoGuideContext';

export const Navbar = () => {
  const { currentRole, currentUser, switchRole, roles, blockchainHealth } = useAuth();
  const { openGuide } = useDemoGuide();
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleRoleSelect = (roleKey) => {
    switchRole(roleKey);
    setRoleDropdownOpen(false);
    if (roleKey === 'USER') navigate('/user');
    else if (roleKey === 'ISSUER') navigate('/issuer');
    else if (roleKey === 'VERIFIER') navigate('/verifier');
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'USER': return <User className="w-4 h-4 text-blue-500" />;
      case 'ISSUER': return <Building2 className="w-4 h-4 text-indigo-500" />;
      case 'VERIFIER': return <Building className="w-4 h-4 text-emerald-500" />;
      default: return <User className="w-4 h-4" />;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-900 border-b border-slate-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Tagline */}
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-brand-300 bg-clip-text text-transparent">
                    SecureID
                  </span>
                  <span className="text-[10px] uppercase tracking-wider bg-brand-500/20 text-brand-300 border border-brand-500/30 px-1.5 py-0.5 rounded font-mono font-medium">
                    SIH 2026
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-normal hidden sm:block">
                  "Prove who you are — without handing over who you are."
                </p>
              </div>
            </Link>
          </div>

          {/* Center / Blockchain & Quick Switch */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              to="/blockchain"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                location.pathname === '/blockchain'
                  ? 'bg-slate-800 border-brand-500 text-brand-300 shadow-sm'
                  : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:border-slate-600'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Cpu className="w-3.5 h-3.5 text-slate-400" />
              <span>Simulated Fabric Ledger</span>
              <span className="text-slate-500">|</span>
              <span className="text-brand-400 font-semibold">Block #{blockchainHealth.blockHeight || 1004}</span>
            </Link>
          </div>

          {/* Right Actions & Role Switcher */}
          <div className="flex items-center space-x-3">
            {/* Hackathon Guided Tour Button */}
            <button
              onClick={() => openGuide()}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-indigo-600 to-brand-600 hover:from-indigo-500 hover:to-brand-500 text-white rounded-lg shadow-sm border border-indigo-400/30 transition-all hover:scale-[1.02]"
              title="Open the step-by-step hackathon demo flow"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span className="font-semibold">SIH Demo Guide</span>
            </button>

            {/* Role Switch Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-2.5 bg-slate-800 hover:bg-slate-750 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center">
                  {getRoleIcon(currentRole)}
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-slate-200 font-semibold leading-tight">{currentUser.name}</div>
                  <div className="text-[10px] text-slate-400 font-mono">{currentUser.role}</div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-2 border-b border-slate-800">
                    <p className="text-xs font-semibold text-slate-300">Switch Demo Role</p>
                    <p className="text-[11px] text-slate-500">Select any role to test end-to-end flow</p>
                  </div>

                  {Object.keys(roles).map((key) => {
                    const r = roles[key];
                    const isActive = currentRole === key;
                    return (
                      <button
                        key={key}
                        onClick={() => handleRoleSelect(key)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 text-left text-xs transition-colors ${
                          isActive ? 'bg-slate-800 text-brand-300' : 'hover:bg-slate-800/60 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <div className="p-1.5 rounded-lg bg-slate-800 border border-slate-700">
                            {getRoleIcon(key)}
                          </div>
                          <div>
                            <div className="font-medium text-slate-100 flex items-center gap-1.5">
                              {r.name}
                              {isActive && <span className="text-[10px] bg-brand-500/20 text-brand-400 px-1 rounded">Active</span>}
                            </div>
                            <div className="text-[11px] text-slate-400">{r.title}</div>
                            <div className="text-[10px] text-slate-500 font-mono">{r.did}</div>
                          </div>
                        </div>
                        {isActive && <Check className="w-4 h-4 text-brand-400" />}
                      </button>
                    );
                  })}

                  <div className="p-2 border-t border-slate-800 bg-slate-950/50">
                    <Link
                      to="/login"
                      onClick={() => setRoleDropdownOpen(false)}
                      className="block text-center text-xs text-brand-400 hover:text-brand-300 font-medium py-1"
                    >
                      View Role Selector Portal &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
