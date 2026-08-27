import React, { useState, useEffect } from 'react';
import { Award, Wallet, ShieldCheck, Plus, Sparkles, Filter, Lock, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { CredentialCard } from '../../components/CredentialCard';
import { useNavigate } from 'react-router-dom';

export const DigitalWallet = () => {
  const { currentUser } = useAuth();
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('ALL');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCredentials = async () => {
      try {
        const res = await api.getCredentials({ holderDid: currentUser.did });
        if (res?.credentials) {
          setCredentials(res.credentials);
        }
      } catch (err) {
        console.error('Error fetching credentials:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCredentials();
  }, [currentUser]);

  const filtered = filterType === 'ALL'
    ? credentials
    : credentials.filter(c => c.category?.toUpperCase() === filterType);

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-brand-50 text-brand-600 border border-brand-100">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">Citizen Digital Wallet</h2>
              <span className="text-[10px] font-mono uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-semibold">
                Hardware Enclave Protected
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Holder: <strong className="text-slate-800">{currentUser.name}</strong> • DID: <span className="font-mono text-brand-600">{currentUser.did}</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/user/share')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md shadow-brand-500/20 transition-all"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Generate Selective Proof</span>
        </button>
      </div>

      {/* Security notice box */}
      <div className="p-4 rounded-xl bg-slate-900 text-slate-300 border border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-slate-800 text-brand-400">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-white block">Self-Sovereign Storage Architecture</span>
            <span className="text-[11px] text-slate-400">
              Personal Data (DOB, addresses, registration numbers) is stored exclusively on your device. The blockchain holds only cryptographic hash anchors.
            </span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-3 text-xs">
        <span className="text-slate-400 font-medium mr-2 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Category:
        </span>
        {['ALL', 'EDUCATION', 'CERTIFICATION', 'IDENTITY'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterType(cat)}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              filterType === cat
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Credentials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cred) => (
          <CredentialCard
            key={cred.id}
            credential={cred}
            onSelectForProof={(c) => navigate('/user/share', { state: { credentialId: c.id } })}
          />
        ))}
      </div>

    </div>
  );
};
