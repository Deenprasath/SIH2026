import React from 'react';
import { useDemoGuide } from '../context/DemoGuideContext';
import { useAuth } from '../context/AuthContext';
import { Sparkles, ArrowRight, ArrowLeft, X, CheckCircle, Shield, Key, Eye, FileText, Check } from 'lucide-react';

export const DemoGuideModal = () => {
  const { isOpen, closeGuide, currentStepIndex, currentStep, allSteps, goToStep, nextStep, prevStep } = useDemoGuide();
  const { currentRole } = useAuth();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl max-w-2xl w-full text-white overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Top Header */}
        <div className="p-6 bg-gradient-to-r from-brand-900 via-indigo-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-brand-500/20 border border-brand-500/40 text-brand-300">
              <Sparkles className="w-6 h-6 text-amber-300 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase px-2 py-0.5 rounded bg-brand-500/30 text-brand-300 font-semibold">
                  SIH 2026 Walkthrough
                </span>
                <span className="text-xs text-slate-400 font-mono">14-Step Flow</span>
              </div>
              <h3 className="font-bold text-lg text-slate-100 mt-0.5">
                SecureID Demo Guide
              </h3>
            </div>
          </div>
          <button
            onClick={closeGuide}
            className="text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="px-6 pt-4 pb-2 bg-slate-950/50 border-b border-slate-800/80">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>Progress: Step {currentStepIndex + 1} of {allSteps.length}</span>
            <span className="text-brand-400 font-bold">{Math.round(((currentStepIndex + 1) / allSteps.length) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-brand-500 to-emerald-400 h-full rounded-full transition-all duration-300"
              style={{ width: `${((currentStepIndex + 1) / allSteps.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          
          <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-brand-400 font-semibold uppercase tracking-wider">
                {currentStep.title}
              </span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-700 font-mono text-slate-300">
                Target Role: <strong className="text-white">{currentStep.role}</strong>
              </span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed font-normal">
              {currentStep.description}
            </p>
          </div>

          {/* Quick Steps Navigation Grid */}
          <div>
            <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2.5">
              Jump to any stage in the flow:
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {allSteps.map((s, idx) => {
                const isCurrent = idx === currentStepIndex;
                const isPassed = idx < currentStepIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => goToStep(idx)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                      isCurrent
                        ? 'bg-brand-600 border-brand-400 text-white font-semibold shadow-md shadow-brand-600/30'
                        : isPassed
                        ? 'bg-slate-800/90 border-emerald-500/30 text-slate-300 hover:border-slate-600'
                        : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1 font-mono text-[10px]">
                      <span>Stage {s.step}</span>
                      {isPassed && <Check className="w-3 h-3 text-emerald-400" />}
                    </div>
                    <div className="truncate text-[11px]">{s.title.split(':')[1] || s.title}</div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer Navigation Buttons */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={prevStep}
            disabled={currentStepIndex === 0}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-xs font-medium text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={() => {
              goToStep(currentStepIndex);
              closeGuide();
            }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-brand-500/20 transition-all hover:scale-[1.02]"
          >
            <span>{currentStep.actionText || 'Jump to Feature'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={nextStep}
            disabled={currentStepIndex === allSteps.length - 1}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-xs font-medium text-slate-200 transition-colors"
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
