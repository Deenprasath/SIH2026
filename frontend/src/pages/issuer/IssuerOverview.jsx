import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  PlusCircle,
  FileCheck2,
  Ban,
  Database,
  Award,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../../components/StatusBadge';

export const IssuerOverview = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    issued: 3,
    active: 3,
    revoked: 0,
    pending: 1
  });
  const [recentCreds, setRecentCreds] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchIssuerData = async () => {
      try {
        const res = await api.getCredentials();
        if (res?.credentials) {
          const list = res.credentials;
          const act = list.filter(c => c.status === 'VERIFIED').length;
          const rev = list.filter(c => c.status === 'REVOKED').length;
          setStats({
            issued: list.length,
            active: act,
            revoked: rev,
            pending: 1
          });
          setRecentCreds(list.slice(0, 5));
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchIssuerData();
  }, []);

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-start space-x-4">
          <div className="p-3 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            <Building2 className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">{currentUser.name}</h2>
              <StatusBadge status="ACCREDITED" size="sm" />
            </div>
            <p className="text-xs text-indigo-200 mt-0.5">{currentUser.title} • NAAC A++ Ranked</p>
            <div className="mt-2 font-mono text-xs text-slate-400">
              DID: <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700 text-indigo-300">{currentUser.did}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/issuer/issue"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-500/25 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Issue New Credential</span>
          </Link>
          <Link
            to="/issuer/revocation"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
          >
            <Ban className="w-4 h-4 text-rose-400" />
            <span>Revocation Registry</span>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Credentials Issued</span>
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <FileCheck2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.issued}</div>
          <p className="text-xs text-slate-500 mt-1">Anchored on Simulated Ledger</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Credentials</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.active}</div>
          <p className="text-xs text-emerald-600 font-medium mt-1">Cryptographically Valid</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Revoked Credentials</span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
              <Ban className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.revoked}</div>
          <p className="text-xs text-slate-500 mt-1">Ledger Revocation Bits</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending Batch</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Database className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.pending}</div>
          <p className="text-xs text-amber-600 font-medium mt-1">Graduation Cohort 2026</p>
        </div>

      </div>

      {/* Issued Credentials Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <FileCheck2 className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-base text-slate-900">Recently Issued Verifiable Credentials</h3>
          </div>
          <Link to="/issuer/credentials" className="text-xs text-indigo-600 hover:text-indigo-700 font-semibold">
            View All Issued &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold font-mono">
              <tr>
                <th className="p-3">Credential ID</th>
                <th className="p-3">Holder Name</th>
                <th className="p-3">Credential Type</th>
                <th className="p-3">SHA-256 Ledger Hash</th>
                <th className="p-3">Issued Date</th>
                <th className="p-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentCreds.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-mono font-bold text-slate-800">{c.id}</td>
                  <td className="p-3 font-semibold text-slate-900">{c.claims?.name || c.holderName}</td>
                  <td className="p-3 text-slate-600">{c.type}</td>
                  <td className="p-3 font-mono text-[11px] text-slate-500">
                    <span className="bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      {c.credentialHash?.substring(0, 16)}...
                    </span>
                  </td>
                  <td className="p-3 text-slate-500">
                    {new Date(c.issuedAt).toLocaleDateString()}
                  </td>
                  <td className="p-3 text-right">
                    <StatusBadge status={c.status} size="sm" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
