import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Award,
  ShieldCheck,
  FolderLock,
  FileQuestion,
  User,
  ArrowRight,
  Share2,
  Lock,
  CheckCircle2,
  ExternalLink,
  Activity,
  Sparkles
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../../components/StatusBadge';

export const UserOverview = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    totalCredentials: 3,
    verifiedCredentials: 3,
    digitalAssets: 4,
    proofRequests: 2
  });
  const [recentLogs, setRecentLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [credsRes, assetsRes, reqsRes, logsRes] = await Promise.all([
          api.getCredentials({ holderDid: currentUser.did }),
          api.getDigitalAssets(),
          api.getVerificationRequests(),
          api.getAuditLogs()
        ]);

        if (credsRes?.credentials) {
          const verified = credsRes.credentials.filter(c => c.status === 'VERIFIED').length;
          setStats({
            totalCredentials: credsRes.credentials.length,
            verifiedCredentials: verified,
            digitalAssets: assetsRes?.assets?.length || 4,
            proofRequests: reqsRes?.requests?.length || 2
          });
        }
        if (logsRes?.logs) {
          setRecentLogs(logsRes.logs.slice(0, 5));
        }
      } catch (err) {
        console.error('Failed to load user overview data', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [currentUser]);

  return (
    <div className="space-y-6">
      
      {/* Welcome & Profile Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-brand-950 border border-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        
        {/* Glow */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-brand-500/40 shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 p-1 rounded-full bg-emerald-500 text-white border-2 border-slate-900">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">{currentUser.name}</h2>
                <StatusBadge status="VERIFIED" size="sm" />
              </div>
              <p className="text-xs text-slate-300 mt-0.5">{currentUser.title}</p>
              <div className="flex items-center gap-2 mt-2 font-mono text-xs text-slate-400">
                <span className="text-brand-400">DID:</span>
                <span className="bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 text-slate-200">
                  {currentUser.did}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/user/share"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md shadow-brand-500/25 transition-all"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Selective Disclosure Studio</span>
            </Link>
            <Link
              to="/user/wallet"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
            >
              <span>View Digital Wallet</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Dashboard Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Credentials</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.totalCredentials}</div>
          <p className="text-xs text-slate-500 mt-1">Stored securely in local enclave</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Verified Credentials</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.verifiedCredentials}</div>
          <p className="text-xs text-emerald-600 font-medium mt-1">100% Cryptographically Valid</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Digital Assets</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
              <FolderLock className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.digitalAssets}</div>
          <p className="text-xs text-slate-500 mt-1">RBAC / ABAC Protected</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Proof Requests</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <FileQuestion className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.proofRequests}</div>
          <p className="text-xs text-amber-600 font-medium mt-1">1 Pending Selective Proof</p>
        </div>

      </div>

      {/* Flagship Demo Highlight Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3.5">
          <div className="p-2.5 rounded-xl bg-emerald-600 text-white shrink-0 shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-emerald-950">
                Pending Verification Request from ABC Technologies
              </h3>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-200/80 text-emerald-900 font-bold">
                Action Required
              </span>
            </div>
            <p className="text-xs text-emerald-800 mt-1">
              "Verify whether the candidate holds a valid Bachelor's Degree." (Degree & Institution only; DOB & Address remain private).
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/user/share')}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shrink-0 shadow-sm transition-all flex items-center gap-1.5"
        >
          <span>Open Selective Proof Studio</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Recent Activity Audit Section */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2.5">
            <Activity className="w-5 h-5 text-brand-600" />
            <h3 className="font-bold text-base text-slate-900">Recent SSI Activity Trail</h3>
          </div>
          <Link to="/user/activity" className="text-xs text-brand-600 hover:text-brand-700 font-semibold">
            View All Audit Logs &rarr;
          </Link>
        </div>

        <div className="divide-y divide-slate-100">
          {recentLogs.map((log) => (
            <div key={log.id} className="py-3.5 flex items-center justify-between text-xs">
              <div className="space-y-1">
                <div className="font-semibold text-slate-800 flex items-center gap-2">
                  <span>{log.action}</span>
                  <span className="text-[10px] text-slate-400 font-mono">({log.organization})</span>
                </div>
                <p className="text-[11px] text-slate-500">{log.details}</p>
              </div>

              <div className="text-right space-y-1 shrink-0 ml-4">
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
