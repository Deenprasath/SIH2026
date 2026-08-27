import React, { useState, useEffect } from 'react';
import { Award, Search, ShieldCheck, Filter } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { CredentialCard } from '../../components/CredentialCard';
import { useNavigate } from 'react-router-dom';

export const UserCredentials = () => {
  const { currentUser } = useAuth();
  const [credentials, setCredentials] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCreds = async () => {
      try {
        const res = await api.getCredentials({ holderDid: currentUser.did });
        if (res?.credentials) setCredentials(res.credentials);
      } catch (e) {
        console.error(e);
      }
    };
    fetchCreds();
  }, [currentUser]);

  const filtered = credentials.filter(c =>
    c.title?.toLowerCase().includes(search.toLowerCase()) ||
    c.issuerName?.toLowerCase().includes(search.toLowerCase()) ||
    c.id?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-brand-50 text-brand-600 border border-brand-100">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">My Verifiable Credentials</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Cryptographically signed by accredited authorities and anchored to the ledger.
            </p>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search credentials..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 w-64"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c) => (
          <CredentialCard
            key={c.id}
            credential={c}
            onSelectForProof={(cred) => navigate('/user/share', { state: { credentialId: cred.id } })}
          />
        ))}
      </div>

    </div>
  );
};
