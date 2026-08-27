import React, { useState, useEffect } from 'react';
import { FileCheck2, Search, Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { api } from '../../services/api';
import { StatusBadge } from '../../components/StatusBadge';

export const IssuedCredentials = () => {
  const [credentials, setCredentials] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchCreds = async () => {
      try {
        const res = await api.getCredentials();
        if (res?.credentials) setCredentials(res.credentials);
      } catch (e) {
        console.error(e);
      }
    };
    fetchCreds();
  }, []);

  const filtered = credentials.filter(c =>
    c.title?.toLowerCase().includes(search.toLowerCase()) ||
    c.claims?.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.id?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Issued Credentials Registry</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              All credentials cryptographically signed and registered by this authority.
            </p>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search issued credentials..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold font-mono">
              <tr>
                <th className="p-4">Credential ID</th>
                <th className="p-4">Holder Name</th>
                <th className="p-4">Degree / Certification</th>
                <th className="p-4">State Hash</th>
                <th className="p-4">Issued Date</th>
                <th className="p-4">Block #</th>
                <th className="p-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-4 font-mono font-bold text-slate-900">{c.id}</td>
                  <td className="p-4 font-semibold text-slate-800">{c.claims?.name || c.holderName}</td>
                  <td className="p-4 text-slate-600">{c.title || c.type}</td>
                  <td className="p-4 font-mono text-[11px] text-slate-500">
                    <span className="bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      {c.credentialHash?.substring(0, 16)}...
                    </span>
                  </td>
                  <td className="p-4 text-slate-500">{new Date(c.issuedAt).toLocaleDateString()}</td>
                  <td className="p-4 font-mono text-slate-500">#{c.blockNumber || 1024}</td>
                  <td className="p-4 text-right">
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
