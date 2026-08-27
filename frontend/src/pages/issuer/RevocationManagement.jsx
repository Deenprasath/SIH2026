import React, { useState, useEffect } from 'react';
import { Ban, AlertTriangle, ShieldCheck, Database, CheckCircle2, RotateCcw } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../../components/StatusBadge';

export const RevocationManagement = () => {
  const { currentUser } = useAuth();
  const [credentials, setCredentials] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [reason, setReason] = useState('Administrative or compliance policy update');
  const [isRevoking, setIsRevoking] = useState(false);
  const [revokedResult, setRevokedResult] = useState(null);

  const fetchCreds = async () => {
    try {
      const res = await api.getCredentials();
      if (res?.credentials) {
        setCredentials(res.credentials);
        if (!selectedId && res.credentials.length > 0) {
          setSelectedId(res.credentials[0].id);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchCreds();
  }, []);

  const handleRevoke = async (e) => {
    e.preventDefault();
    if (!selectedId) return;
    setIsRevoking(true);

    try {
      const res = await api.revokeCredential(selectedId, reason, currentUser.did);
      if (res?.success) {
        setRevokedResult(res);
        await fetchCreds();
      }
    } catch (err) {
      console.error('Revocation failed:', err);
    } finally {
      setIsRevoking(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-rose-500/20 text-rose-300 border border-rose-500/30">
            <Ban className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Cryptographic Revocation Registry</h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Anchor revocation status directly on the ledger to immediately invalidate selective proofs.
            </p>
          </div>
        </div>

        <span className="text-[10px] font-mono uppercase bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2.5 py-1 rounded-full font-semibold">
          Ledger Revocation Bits
        </span>
      </div>

      {/* Revoke Form */}
      <form onSubmit={handleRevoke} className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-5">
        
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block mb-0.5">Cryptographic Notice</span>
            When a credential is revoked, its on-chain revocation bit is toggled. Any verifier checking proofs generated from this credential will instantly receive a REVOKED response.
          </div>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 font-semibold mb-1.5">Select Credential to Revoke</label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-rose-500 focus:outline-none text-slate-800 font-medium"
            >
              {credentials.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id} — {c.title} ({c.claims?.name || c.holderName}) [{c.status}]
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1.5">Revocation Reason</label>
            <textarea
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-rose-500 focus:outline-none text-slate-800 font-medium"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end">
          <button
            type="submit"
            disabled={isRevoking}
            className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-rose-500/25 flex items-center gap-2 transition-all"
          >
            <Ban className="w-4 h-4" />
            <span>{isRevoking ? 'Updating Ledger Revocation Bits...' : 'Revoke Credential on Ledger'}</span>
          </button>
        </div>

      </form>

      {/* Revocation Result Notification */}
      {revokedResult && (
        <div className="p-5 rounded-2xl bg-slate-900 border border-rose-500/40 text-white space-y-3 animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center space-x-2 text-rose-400 font-bold text-xs font-mono">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>REVOCATION ANCHORED ON BLOCKCHAIN</span>
            </div>
            <StatusBadge status="REVOKED" size="sm" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3 rounded-lg bg-slate-800/80">
              <span className="text-slate-400 block">Credential ID:</span>
              <span className="text-rose-300 font-bold">{revokedResult.credential?.id}</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-800/80">
              <span className="text-slate-400 block">Transaction ID:</span>
              <span className="text-brand-300">{revokedResult.transaction?.txId}</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-800/80">
              <span className="text-slate-400 block">Block Number:</span>
              <span className="text-white">#{revokedResult.block?.index}</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
