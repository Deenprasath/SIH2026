import React, { useState, useEffect } from 'react';
import { Activity, ShieldCheck, Database, Filter, Search, Calendar } from 'lucide-react';
import { api } from '../../services/api';
import { StatusBadge } from '../../components/StatusBadge';

export const UserActivity = () => {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await api.getAuditLogs();
        if (res?.logs) setLogs(res.logs);
      } catch (e) {
        console.error(e);
      }
    };
    fetchLogs();
  }, []);

  const filtered = logs.filter(l =>
    l.action?.toLowerCase().includes(search.toLowerCase()) ||
    l.organization?.toLowerCase().includes(search.toLowerCase()) ||
    l.txId?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-brand-50 text-brand-600 border border-brand-100">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Activity & Audit Trail</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Immutable cryptographically signed event log of all identity and verification events.
            </p>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search audit trail..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 w-64"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold font-mono">
              <tr>
                <th className="p-4">Timestamp</th>
                <th className="p-4">Action</th>
                <th className="p-4">User / Holder</th>
                <th className="p-4">Organization</th>
                <th className="p-4">Transaction ID</th>
                <th className="p-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-4 font-mono text-slate-500 whitespace-nowrap">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="p-4 font-semibold text-slate-800">
                    <div>{log.action}</div>
                    <div className="text-[11px] text-slate-400 font-normal mt-0.5">{log.details}</div>
                  </td>
                  <td className="p-4 text-slate-700">{log.user}</td>
                  <td className="p-4 text-slate-700 font-medium">{log.organization}</td>
                  <td className="p-4 font-mono text-brand-600">
                    <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200">
                      {log.txId || 'TX-9A83F2'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <StatusBadge status={log.status} size="sm" />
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
