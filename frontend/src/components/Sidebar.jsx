import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Wallet,
  Award,
  Share2,
  FolderLock,
  Activity,
  ShieldCheck,
  PlusCircle,
  FileCheck2,
  Ban,
  Search,
  FileText,
  KeyRound,
  Database,
  History,
  Layers,
  LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Sidebar = () => {
  const { currentRole, currentUser, switchRole } = useAuth();
  const location = useLocation();

  const userNav = [
    { label: 'Overview', path: '/user', icon: LayoutDashboard, exact: true },
    { label: 'Digital Wallet', path: '/user/wallet', icon: Wallet },
    { label: 'My Credentials', path: '/user/credentials', icon: Award },
    { label: 'Share Proof (Selective)', path: '/user/share', icon: Share2, highlight: true },
    { label: 'Digital Assets & Access', path: '/user/assets', icon: FolderLock },
    { label: 'Activity & Audit', path: '/user/activity', icon: Activity },
    { label: 'Security Center', path: '/user/security', icon: ShieldCheck }
  ];

  const issuerNav = [
    { label: 'Overview', path: '/issuer', icon: LayoutDashboard, exact: true },
    { label: 'Issue Credential', path: '/issuer/issue', icon: PlusCircle, highlight: true },
    { label: 'Issued Credentials', path: '/issuer/credentials', icon: FileCheck2 },
    { label: 'Revocation Registry', path: '/issuer/revocation', icon: Ban },
    { label: 'Issuer Profile & Keys', path: '/issuer/profile', icon: KeyRound },
    { label: 'Audit Logs', path: '/issuer/audit', icon: History }
  ];

  const verifierNav = [
    { label: 'Overview', path: '/verifier', icon: LayoutDashboard, exact: true },
    { label: 'Verify Credential / Proof', path: '/verifier/verify', icon: Search, highlight: true },
    { label: 'Verification Requests', path: '/verifier/requests', icon: FileText },
    { label: 'Verified Records', path: '/verifier/records', icon: Award },
    { label: 'Digital Asset Access', path: '/verifier/assets', icon: FolderLock },
    { label: 'Cryptographic Audit', path: '/verifier/audit', icon: History }
  ];

  let currentNav = userNav;
  let roleTitle = 'Citizen Identity';
  let badgeColor = 'bg-blue-500/10 text-blue-400 border-blue-500/20';

  if (currentRole === 'ISSUER') {
    currentNav = issuerNav;
    roleTitle = 'Issuing Authority';
    badgeColor = 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
  } else if (currentRole === 'VERIFIER') {
    currentNav = verifierNav;
    roleTitle = 'Verifier Portal';
    badgeColor = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
  }

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col justify-between shrink-0 min-h-[calc(100vh-4rem)]">
      
      {/* Top Profile / Role Banner */}
      <div>
        <div className="p-4 border-b border-slate-800 bg-slate-950/40">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded border ${badgeColor}`}>
              {roleTitle}
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Active
            </span>
          </div>
          <p className="font-semibold text-sm text-slate-100 truncate">{currentUser.name}</p>
          <p className="text-[11px] text-slate-400 font-mono truncate">{currentUser.did}</p>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1">
          <div className="px-3 py-1 text-[10px] uppercase font-mono tracking-wider text-slate-500">
            Navigation
          </div>
          
          {currentNav.map((item) => {
            const Icon = item.icon;
            const isActive = item.exact
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white font-semibold shadow-md shadow-brand-600/30'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                } ${item.highlight && !isActive ? 'border border-brand-500/30 text-brand-300 bg-brand-950/20' : ''}`}
              >
                <div className="flex items-center space-x-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-brand-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.highlight && (
                  <span className="text-[9px] uppercase px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 font-semibold font-mono">
                    Demo
                  </span>
                )}
              </NavLink>
            );
          })}

          {/* Common Blockchain Ledger Explorer */}
          <div className="pt-3">
            <div className="px-3 py-1 text-[10px] uppercase font-mono tracking-wider text-slate-500">
              Simulated Ledger
            </div>
            <NavLink
              to="/blockchain"
              className={`flex items-center space-x-2.5 px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                location.pathname === '/blockchain'
                  ? 'bg-brand-600 text-white font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Database className="w-4 h-4 text-brand-400" />
              <span>Blockchain Explorer</span>
            </NavLink>
          </div>
        </nav>
      </div>

      {/* Bottom Switcher / Session Info */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/60 text-xs">
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>SSI Environment</span>
            <span className="font-mono text-brand-400">v1.0 (MVP)</span>
          </div>
          <div className="text-[10px] text-slate-400 leading-tight">
            Cryptographic Selective Disclosure & Zero-PII Ledger enabled.
          </div>
        </div>

        <div className="mt-2 flex gap-1">
          <button
            onClick={() => switchRole('USER')}
            className={`flex-1 py-1 text-[10px] rounded text-center border font-medium ${currentRole === 'USER' ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'}`}
          >
            User
          </button>
          <button
            onClick={() => switchRole('ISSUER')}
            className={`flex-1 py-1 text-[10px] rounded text-center border font-medium ${currentRole === 'ISSUER' ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'}`}
          >
            Issuer
          </button>
          <button
            onClick={() => switchRole('VERIFIER')}
            className={`flex-1 py-1 text-[10px] rounded text-center border font-medium ${currentRole === 'VERIFIER' ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'}`}
          >
            Verifier
          </button>
        </div>
      </div>

    </aside>
  );
};
