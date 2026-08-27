import React, { useState, useEffect } from 'react';
import { CheckCircle2, Shield, Loader2, Database, Key, Check } from 'lucide-react';

export const VerificationAnimation = ({ onComplete, durationMs = 2400 }) => {
  const [currentStage, setCurrentStage] = useState(0);

  const stages = [
    { label: 'Preparing proof payload & cryptographic claims', icon: Shield },
    { label: 'Signing proof with holder enclave private key', icon: Key },
    { label: 'Resolving Issuing Authority DID & public key', icon: Shield },
    { label: 'Querying simulated blockchain ledger & revocation status', icon: Database },
    { label: 'Cryptographic proof validated & anchored successfully', icon: CheckCircle2 }
  ];

  useEffect(() => {
    const stepDuration = durationMs / stages.length;
    const intervals = [];

    stages.forEach((_, idx) => {
      const timer = setTimeout(() => {
        setCurrentStage(idx);
        if (idx === stages.length - 1) {
          setTimeout(() => {
            if (onComplete) onComplete();
          }, stepDuration);
        }
      }, idx * stepDuration);
      intervals.push(timer);
    });

    return () => intervals.forEach(t => clearTimeout(t));
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-6 text-white shadow-2xl space-y-5">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-400 animate-ping"></div>
          <h4 className="font-semibold text-sm tracking-wide text-slate-100 uppercase font-mono">
            Zero-Knowledge & Ledger Verification Pipeline
          </h4>
        </div>
        <span className="text-xs font-mono text-brand-400">
          Stage {Math.min(currentStage + 1, stages.length)} / {stages.length}
        </span>
      </div>

      <div className="space-y-3">
        {stages.map((stage, idx) => {
          const isDone = idx < currentStage;
          const isCurrent = idx === currentStage;
          const isPending = idx > currentStage;
          const Icon = stage.icon;

          return (
            <div
              key={idx}
              className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
                isCurrent
                  ? 'bg-slate-800/90 border-brand-500 text-brand-300 shadow-md shadow-brand-500/10'
                  : isDone
                  ? 'bg-slate-900/60 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-950/40 border-slate-800/60 text-slate-500'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold ${
                    isDone
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : isCurrent
                      ? 'bg-brand-500/20 text-brand-400 border border-brand-500/40 animate-pulse'
                      : 'bg-slate-800 text-slate-600 border border-slate-700'
                  }`}
                >
                  {isDone ? <Check className="w-4 h-4" /> : idx + 1}
                </div>
                <span className="text-xs font-medium">{stage.label}</span>
              </div>

              <div>
                {isCurrent && <Loader2 className="w-4 h-4 text-brand-400 animate-spin" />}
                {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                {isPending && <span className="text-[11px] font-mono text-slate-600">WAITING</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
