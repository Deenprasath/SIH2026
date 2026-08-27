import React, { useState, useEffect } from 'react';
import { FileText, PlusCircle, Building, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../../components/StatusBadge';
import { useNavigate } from 'react-router-dom';

export const VerificationRequests = () => {
  const { currentUser, switchRole } = useAuth();
  const [requests, setRequests] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newPurpose, setNewPurpose] = useState('');
  const [newRequiredClaims, setNewRequiredClaims] = useState(['degree', 'institution']);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReqs = async () => {
      try {
        const res = await api.getVerificationRequests();
        if (res?.requests) setRequests(res.requests);
      } catch (e) {
        console.error(e);
      }
    };
    fetchReqs();
  }, []);

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    try {
      const res = await api.createVerificationRequest({
        verifierDid: currentUser.did,
        verifierName: currentUser.name,
        credentialType: 'Degree Credential',
        purpose: newPurpose || 'Verify whether candidate holds a valid Bachelor\'s Degree.',
        requiredClaims: newRequiredClaims
      });
      if (res?.request) {
        setRequests([res.request, ...requests]);
        setIsCreating(false);
        setNewPurpose('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleTestRespondAsUser = () => {
    switchRole('USER');
    navigate('/user/share');
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Verification Requests</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Outbound credential verification claims requested from citizen wallets.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsCreating(!isCreating)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-500/20 transition-all self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Verification Request</span>
        </button>
      </div>

      {/* New Request Drawer / Form */}
      {isCreating && (
        <form onSubmit={handleCreateRequest} className="p-5 rounded-2xl bg-white border border-emerald-200 shadow-sm space-y-4 animate-in fade-in">
          <h3 className="font-bold text-sm text-slate-900">Dispatch New Verification Request</h3>
          
          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Verification Purpose</label>
              <input
                type="text"
                placeholder="e.g. Verify whether candidate holds a valid Bachelor's Degree"
                value={newPurpose}
                onChange={(e) => setNewPurpose(e.target.value)}
                required
                className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Required Claims</label>
              <div className="flex gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono text-xs">
                  degree
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono text-xs">
                  institution
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
            >
              Send Request to Citizen
            </button>
          </div>
        </form>
      )}

      {/* Requests List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {requests.map((r) => (
          <div key={r.requestId} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-xs text-slate-700">{r.requestId}</span>
              <StatusBadge status={r.status} size="sm" />
            </div>

            <div>
              <h4 className="font-bold text-sm text-slate-900">{r.credentialType}</h4>
              <p className="text-xs text-slate-600 italic mt-1">"{r.purpose}"</p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="text-slate-500 font-mono">
                Claims: {r.requiredClaims?.join(', ')}
              </div>

              {r.status === 'COMPLETED' ? (
                <span className="font-mono text-emerald-600 font-bold">Proof: {r.proofId}</span>
              ) : (
                <button
                  onClick={handleTestRespondAsUser}
                  className="text-brand-600 hover:text-brand-700 font-semibold flex items-center gap-1"
                >
                  <span>Respond as User</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
