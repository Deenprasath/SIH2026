import React, { useState } from 'react';
import { Award, ShieldCheck, Share2, Eye, ExternalLink, QrCode, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { useNavigate } from 'react-router-dom';

export const CredentialCard = ({ credential, onSelectForProof }) => {
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const navigate = useNavigate();

  if (!credential) return null;

  const {
    id,
    title,
    type,
    issuerName,
    issuerDid,
    holderName,
    holderDid,
    status,
    issuedAt,
    claims,
    credentialHash,
    txId,
    blockNumber
  } = credential;

  const formattedDate = issuedAt ? new Date(issuedAt).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }) : '15 August 2026';

  const handleShareClick = () => {
    if (onSelectForProof) {
      onSelectForProof(credential);
    } else {
      navigate('/user/share', { state: { credentialId: id } });
    }
  };

  return (
    <>
      {/* Credential Card */}
      <div className="relative bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between overflow-hidden group">
        
        {/* Top Accent Gradient Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-600 via-indigo-600 to-emerald-500"></div>

        <div>
          {/* Header & Status */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 rounded-xl bg-brand-50 text-brand-600 border border-brand-100/80">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  {type || 'Verifiable Credential'}
                </span>
                <h3 className="font-bold text-slate-900 text-base leading-snug">{title || 'Bachelor of Engineering'}</h3>
              </div>
            </div>
            <StatusBadge status={status || 'VERIFIED'} />
          </div>

          {/* Issuer & Holder Details */}
          <div className="space-y-2 py-3 border-y border-slate-100 text-xs">
            <div>
              <span className="text-slate-400 font-medium">Issued by:</span>
              <p className="font-semibold text-slate-800 text-xs mt-0.5">{issuerName}</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-slate-400 font-medium">Credential Holder:</span>
                <p className="font-semibold text-slate-800 text-xs">{holderName || 'Deenprasath'}</p>
              </div>
              <div>
                <span className="text-slate-400 font-medium">Issued Date:</span>
                <p className="font-semibold text-slate-800 text-xs">{formattedDate}</p>
              </div>
            </div>
            <div>
              <span className="text-slate-400 font-medium">Credential ID:</span>
              <p className="font-mono text-slate-700 text-[11px] font-medium">{id}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 pt-3 flex items-center justify-between gap-2 border-t border-slate-100">
          <button
            onClick={() => setViewModalOpen(true)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Credential</span>
          </button>

          <button
            onClick={handleShareClick}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share (Selective)</span>
          </button>
        </div>

      </div>

      {/* FULL CREDENTIAL MODAL - STORED IN USER WALLET */}
      {viewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 text-slate-800 max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-brand-100 text-brand-700">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">{title}</h3>
                  <p className="text-xs text-slate-500 font-mono">ID: {id}</p>
                </div>
              </div>
              <button
                onClick={() => setViewModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            {/* Crucial Banner for Hackathon Demo */}
            <div className="my-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <span className="font-bold uppercase tracking-wider block">
                  FULL CREDENTIAL – STORED IN USER WALLET
                </span>
                <span className="text-[11px] text-emerald-700">
                  All personal fields (DOB, Address, Registration No) reside exclusively in your device enclave. Only hashes are anchored on-chain.
                </span>
              </div>
            </div>

            {/* Claims Table */}
            <div className="space-y-3 mb-5">
              <h4 className="text-xs font-semibold uppercase font-mono text-slate-500">
                Encrypted & Stored Claims
              </h4>
              <div className="bg-slate-50 rounded-xl border border-slate-200 divide-y divide-slate-200 text-xs">
                {claims && Object.entries(claims).map(([key, val]) => (
                  <div key={key} className="flex items-center justify-between p-2.5">
                    <span className="text-slate-500 font-medium capitalize">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                    <span className="font-semibold text-slate-800 font-mono text-right">{String(val)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cryptographic Ledger Metadata */}
            <div className="bg-slate-900 text-slate-300 rounded-xl p-4 text-xs font-mono space-y-2 border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-1.5">
                <span className="flex items-center gap-1.5 text-brand-400">
                  <ShieldCheck className="w-3.5 h-3.5" /> Ledger Verification Record
                </span>
                <span className="text-[10px] text-emerald-400">BLOCK #{blockNumber || 1024}</span>
              </div>
              <div className="truncate">
                <span className="text-slate-500">SHA-256 Hash: </span>
                <span className="text-brand-300">{credentialHash || '8f72a9c4b12093847291a823f9012a9c38192837461928374621'}</span>
              </div>
              <div className="truncate">
                <span className="text-slate-500">Tx ID: </span>
                <span className="text-slate-300">{txId || 'TX-9A83F2'}</span>
              </div>
              <div className="truncate">
                <span className="text-slate-500">Issuer DID: </span>
                <span className="text-indigo-400">{issuerDid}</span>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="mt-5 pt-3 flex items-center justify-end gap-2 border-t border-slate-200">
              <button
                onClick={() => setViewModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setViewModalOpen(false);
                  handleShareClick();
                }}
                className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Create Selective Proof</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
