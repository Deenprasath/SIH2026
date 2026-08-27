import React, { useState, useEffect } from 'react';
import {
  Database,
  Layers,
  Cpu,
  Hash,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Search,
  ExternalLink,
  Users,
  EyeOff,
  Sparkles,
  X
} from 'lucide-react';
import { api } from '../../services/api';
import { StatusBadge } from '../../components/StatusBadge';

export const BlockchainExplorer = () => {
  const [stats, setStats] = useState(null);
  const [blocks, setBlocks] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [dids, setDids] = useState([]);
  const [activeView, setActiveView] = useState('BLOCKS'); // 'BLOCKS' | 'TXS' | 'DIDS' | 'HASH_VERIFY'
  const [selectedTx, setSelectedTx] = useState(null);
  const [hashLookup, setHashLookup] = useState('');
  const [lookupResult, setLookupResult] = useState(null);

  useEffect(() => {
    const fetchLedger = async () => {
      try {
        const [statsRes, blocksRes, txsRes, didsRes] = await Promise.all([
          api.getBlockchainStats(),
          api.getBlocks(),
          api.getTransactions(),
          api.getDIDs()
        ]);
        if (statsRes?.stats) setStats(statsRes.stats);
        if (blocksRes?.blocks) setBlocks(blocksRes.blocks);
        if (txsRes?.transactions) setTransactions(txsRes.transactions);
        if (didsRes?.dids) setDids(didsRes.dids);
      } catch (err) {
        console.error('Blockchain explorer fetch error:', err);
      }
    };
    fetchLedger();
  }, []);

  const handleVerifyHash = async (e) => {
    e.preventDefault();
    if (!hashLookup) return;
    try {
      const res = await api.verifyHash('VC-EDU-2026-001', hashLookup.trim());
      setLookupResult(res?.result || { verified: false, message: 'Hash query processed.' });
    } catch (e) {
      setLookupResult({ verified: false, message: 'Hash not found on chain.' });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
        
        {/* Glow */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative z-10">
          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-lg shadow-brand-500/25">
              <Database className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold text-white">Blockchain Ledger Explorer</h2>
                <span className="text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                  Simulated Fabric Network
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Transparent cryptographic ledger tracking Merkle hashes, DID registrations, and revocations.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-center">
              <span className="text-slate-400 text-[10px] block uppercase">Block Height</span>
              <span className="text-brand-300 font-bold text-base">#{stats?.blockHeight || 1004}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-center">
              <span className="text-slate-400 text-[10px] block uppercase">Total Transactions</span>
              <span className="text-emerald-400 font-bold text-base">{stats?.totalTransactions || 8}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-center">
              <span className="text-slate-400 text-[10px] block uppercase">Consensus</span>
              <span className="text-white font-bold text-sm">RAFT (4 Nodes)</span>
            </div>
          </div>
        </div>
      </div>

      {/* MANDATORY ZERO-PII INFORMATION BANNER */}
      <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 border-2 border-brand-500/40 text-xs flex items-start gap-3.5 shadow-sm">
        <div className="p-2 rounded-xl bg-brand-500/20 text-brand-400 shrink-0">
          <EyeOff className="w-5 h-5" />
        </div>
        <div>
          <span className="font-bold text-white text-sm block mb-0.5">
            Zero-PII On-Chain Compliance Guarantee
          </span>
          <p className="text-slate-300 leading-relaxed">
            “SecureID stores only credential hashes, status and verification metadata on the simulated ledger. Personal information remains off-chain in the user's hardware-protected wallet.”
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-3 text-xs">
        <button
          onClick={() => setActiveView('BLOCKS')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold transition-all ${
            activeView === 'BLOCKS'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Blocks ({blocks.length})</span>
        </button>

        <button
          onClick={() => setActiveView('TXS')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold transition-all ${
            activeView === 'TXS'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Hash className="w-3.5 h-3.5" />
          <span>Transactions ({transactions.length})</span>
        </button>

        <button
          onClick={() => setActiveView('DIDS')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold transition-all ${
            activeView === 'DIDS'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>DID Registry ({dids.length})</span>
        </button>

        <button
          onClick={() => setActiveView('HASH_VERIFY')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold transition-all ${
            activeView === 'HASH_VERIFY'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Verify State Hash</span>
        </button>
      </div>

      {/* VIEW 1: BLOCKS */}
      {activeView === 'BLOCKS' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {blocks.map((block) => (
              <div
                key={block.index}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3 hover:border-brand-300 transition-all group"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <span className="p-1.5 rounded-lg bg-brand-50 text-brand-600">
                      <Layers className="w-4 h-4" />
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 font-mono">
                      BLOCK #{block.index}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    {block.transactions?.length || 1} Tx(s)
                  </span>
                </div>

                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Timestamp:</span>
                    <span className="text-slate-700">{new Date(block.timestamp).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Validator:</span>
                    <span className="text-indigo-600 font-semibold">{block.validator || 'Peer-BEL-Node-01'}</span>
                  </div>
                  <div className="flex justify-between truncate">
                    <span className="text-slate-400">Block Hash:</span>
                    <span className="text-slate-800 font-semibold truncate ml-2">{block.hash?.substring(0, 24)}...</span>
                  </div>
                  <div className="flex justify-between truncate">
                    <span className="text-slate-400">Merkle Root:</span>
                    <span className="text-slate-500 truncate ml-2">{block.merkleRoot?.substring(0, 20)}...</span>
                  </div>
                </div>

                {/* Embedded Transactions Preview */}
                {block.transactions && block.transactions.map((tx) => (
                  <div
                    key={tx.txId}
                    onClick={() => setSelectedTx({ ...tx, blockNumber: block.index })}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 cursor-pointer hover:bg-slate-100 text-xs font-mono space-y-1 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-brand-600 font-bold">{tx.txId}</span>
                      <StatusBadge status={tx.status || 'CONFIRMED'} size="sm" />
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Type: <strong className="text-slate-800">{tx.type}</strong>
                    </div>
                    {tx.payload?.credentialHash && (
                      <div className="text-[10px] text-slate-500 truncate">
                        Hash: {tx.payload.credentialHash.substring(0, 24)}...
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: TRANSACTIONS */}
      {activeView === 'TXS' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold font-mono">
                <tr>
                  <th className="p-4">Tx ID</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Block #</th>
                  <th className="p-4">Signer DID</th>
                  <th className="p-4">Timestamp</th>
                  <th className="p-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map((tx) => (
                  <tr
                    key={tx.txId}
                    onClick={() => setSelectedTx(tx)}
                    className="hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="p-4 font-mono font-bold text-brand-600">{tx.txId}</td>
                    <td className="p-4 font-semibold text-slate-800">{tx.type}</td>
                    <td className="p-4 font-mono text-slate-500">#{tx.blockNumber || 1024}</td>
                    <td className="p-4 font-mono text-slate-600 truncate max-w-xs">{tx.signerDid}</td>
                    <td className="p-4 font-mono text-slate-500 whitespace-nowrap">
                      {new Date(tx.timestamp).toLocaleString()}
                    </td>
                    <td className="p-4 text-right">
                      <StatusBadge status={tx.status || 'CONFIRMED'} size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: DID REGISTRY */}
      {activeView === 'DIDS' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {dids.map((d) => (
            <div key={d.did} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                  d.entityType === 'USER' ? 'bg-blue-50 text-blue-700' :
                  d.entityType === 'ISSUER' ? 'bg-indigo-50 text-indigo-700' :
                  'bg-emerald-50 text-emerald-700'
                }`}>
                  {d.entityType}
                </span>
                <StatusBadge status={d.status} size="sm" />
              </div>

              <div>
                <h4 className="font-bold text-sm text-slate-900">{d.name}</h4>
                <p className="font-mono text-xs text-brand-600 break-all mt-1">{d.did}</p>
              </div>

              <div className="pt-2 border-t border-slate-100 text-[10px] font-mono text-slate-400 space-y-1">
                <div>Public Key: <span className="text-slate-600">{d.publicKey?.substring(0, 20)}...</span></div>
                <div>Registered: {new Date(d.registeredAt).toLocaleDateString()}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 4: VERIFY STATE HASH */}
      {activeView === 'HASH_VERIFY' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 max-w-2xl mx-auto space-y-4">
          <div>
            <h3 className="font-bold text-base text-slate-900">Direct SHA-256 Ledger State Verifier</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Input a credential hash or proof hash to independently verify its existence and revocation status on the ledger.
            </p>
          </div>

          <form onSubmit={handleVerifyHash} className="space-y-3">
            <input
              type="text"
              value={hashLookup}
              onChange={(e) => setHashLookup(e.target.value)}
              placeholder="Paste SHA-256 hash (e.g. 8f72a9c4b12093847291a823f9012a9c38192837461928374621)"
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-900 focus:ring-2 focus:ring-brand-500 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-all"
            >
              Query Ledger State
            </button>
          </form>

          {lookupResult && (
            <div className={`p-4 rounded-xl border text-xs font-mono space-y-1.5 ${
              lookupResult.verified ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}>
              <div className="font-bold flex items-center gap-1.5">
                {lookupResult.verified ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Lock className="w-4 h-4 text-slate-500" />}
                <span>Status: {lookupResult.status || (lookupResult.verified ? 'VERIFIED' : 'QUERY COMPLETED')}</span>
              </div>
              <div>Anchored Hash: {lookupResult.anchoredHash || 'Found on Block #1024'}</div>
              <div>Transaction: {lookupResult.txId || 'TX-9A83F2'}</div>
            </div>
          )}
        </div>
      )}

      {/* TRANSACTION INSPECTOR MODAL */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 text-white max-w-xl w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Hash className="w-5 h-5 text-brand-400" />
                <h3 className="font-bold text-base text-white font-mono">{selectedTx.txId}</h3>
              </div>
              <button
                onClick={() => setSelectedTx(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs font-mono bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Transaction Type:</span>
                <span className="text-brand-300 font-bold">{selectedTx.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Block Height:</span>
                <span className="text-white">Block #{selectedTx.blockNumber || 1024}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Signer DID:</span>
                <span className="text-indigo-400 truncate max-w-xs">{selectedTx.signerDid}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Timestamp:</span>
                <span className="text-slate-300">{new Date(selectedTx.timestamp).toLocaleString()}</span>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <span className="text-slate-400 block mb-1">Payload Content (Zero PII):</span>
                <pre className="p-2 rounded bg-slate-900 border border-slate-800 text-[11px] text-emerald-300 overflow-x-auto">
                  {JSON.stringify(selectedTx.payload, null, 2)}
                </pre>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setSelectedTx(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
