import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Copy, Check, ExternalLink, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const QRCodeModal = ({ isOpen, onClose, proofId, url, title = 'Verification QR Code' }) => {
  if (!isOpen) return null;
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const { switchRole } = useAuth();

  const qrValue = url || `https://secureid.local/verify/${proofId || 'PRF-2026-0001'}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(proofId || qrValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTestInVerifier = () => {
    switchRole('VERIFIER');
    onClose();
    navigate('/verifier/verify', { state: { autoFillProofId: proofId } });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 text-slate-800 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2.5 rounded-xl bg-brand-50 text-brand-600 border border-brand-100">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg leading-tight">{title}</h3>
            <p className="text-xs text-slate-500">Scan to verify selective disclosure proof on ledger</p>
          </div>
        </div>

        {/* QR Display */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center mb-4">
          <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200">
            <QRCodeSVG
              value={qrValue}
              size={180}
              level="H"
              includeMargin={true}
              imageSettings={{
                src: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230284c7'><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'></path></svg>",
                x: undefined,
                y: undefined,
                height: 24,
                width: 24,
                excavate: true,
              }}
            />
          </div>
          <div className="mt-3 text-center">
            <span className="text-xs text-slate-500 font-mono">Proof Identifier:</span>
            <div className="font-mono font-bold text-brand-700 text-sm tracking-wide mt-0.5">
              {proofId || 'PRF-2026-0001'}
            </div>
          </div>
        </div>

        {/* Copy / Actions */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-slate-600">
            <span className="truncate mr-2">{qrValue}</span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-brand-600 hover:text-brand-700 font-semibold shrink-0"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <button
            onClick={handleTestInVerifier}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-brand-500/20 transition-all hover:scale-[1.01]"
          >
            <span>Test Proof in Verifier Dashboard</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
