import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  QrCode,
  Sparkles
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../../components/StatusBadge';

export const VerifierOverview = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    requests: 2,
    verified: 12,
    rejected: 1,
    pending: 1
  });
  const [recentAudits, setRecentAudits] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVerifierData = async () => {
      try {
        const res = await api.getAuditLogs();
        if (res?.logs) {
          setRecentAudits(res.logs.slice(0, 5));
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchVerifierData();
  }, []);

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-emerald-950 border border-slate-800 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-start space-x-4">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <Building className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">{currentUser.name}</h2>
              <StatusBadge status="AUTHORIZED" size="sm" />
            </div>
            <p className="text-xs text-emerald-200 mt-0.5">{currentUser.title} • Zero-PII Ingestion Mode</p>
            <div className="mt-2 font-mono text-xs text-slate-400">
              DID: <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700 text-emerald-300">{currentUser.did}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/verifier/verify"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-500/25 transition-all"
          >
            <Search className="w-4 h-4" />
            <span>Verify Proof ID / QR</span>
          </Link>
          <Link
            to="/verifier/requests"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
          >
            <span>Verification Requests</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Verification Requests</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <Building className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.requests}</div>
          <p className="text-xs text-slate-500 mt-1">Selective proof requests dispatched</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Verified Proofs</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.verified}</div>
          <p className="text-xs text-emerald-600 font-medium mt-1">100% Cryptographic Match</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Rejected / Revoked</span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
              <XCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.rejected}</div>
          <p className="text-xs text-slate-500 mt-1">Failed hash or revoked on-chain</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending User Response</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.pending}</div>
          <p className="text-xs text-amber-600 font-medium mt-1">Awaiting citizen consent</p>
        </div>

      </div>

      {/* Recent Cryptographic Verifications */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-base text-slate-900">Recent Proof Verification Audits</h3>
          </div>
          <Link to="/verifier/audit" className="text-xs text-emerald-600 hover:text-emerald-700 font-semibold">
            View All Audits &rarr;
          </Link>
        </div>

        <div className="divide-y divide-slate-100">
          {recentAudits.map((log) => (
            <div key={log.id} className="py-3.5 flex items-center justify-between text-xs">
              <div>
                <div className="font-semibold text-slate-800">{log.action}</div>
                <p className="text-[11px] text-slate-500 mt-0.5">{log.details}</p>
              </div>

              <div className="text-right shrink-0 ml-4 space-y-1">
                <StatusBadge status={log.status} size="sm" />
                <div className="text-[10px] text-slate-400 font-mono">
                  {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
