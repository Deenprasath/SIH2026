import React, { useState, useEffect } from 'react';
import {
  FolderLock,
  Shield,
  Users,
  Lock,
  FileText,
  Key,
  CheckCircle2,
  Sliders,
  Share2,
  Save,
  Check,
  AlertCircle
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../../components/StatusBadge';

export const DigitalAssets = () => {
  const { currentUser } = useAuth();
  const [assets, setAssets] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [permissions, setPermissions] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const res = await api.getDigitalAssets();
        if (res?.assets && res.assets.length > 0) {
          setAssets(res.assets);
          setSelectedAsset(res.assets[1] || res.assets[0]); // Default to Property Title
          setPermissions(res.assets[1]?.permissions || res.assets[0]?.permissions || []);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchAssets();
  }, []);

  const handleAssetSelect = (asset) => {
    setSelectedAsset(asset);
    setPermissions(JSON.parse(JSON.stringify(asset.permissions || [])));
    setSaveSuccess(false);
  };

  const handleTogglePermission = (permIndex, field) => {
    const updated = [...permissions];
    updated[permIndex][field] = !updated[permIndex][field];
    setPermissions(updated);
    setSaveSuccess(false);
  };

  const handleSavePermissions = async () => {
    if (!selectedAsset) return;
    setIsSaving(true);
    try {
      const res = await api.updateAssetPermissions(selectedAsset.assetId, permissions, currentUser.did);
      if (res?.asset) {
        // update local list
        setAssets(assets.map(a => a.assetId === res.asset.assetId ? res.asset : a));
        setSelectedAsset(res.asset);
      }
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (e) {
      console.error('Failed to update permissions', e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-brand-50 text-brand-600 border border-brand-100">
            <FolderLock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Digital Asset & Access Management</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Decentralized Attribute-Based (ABAC) and Role-Based (RBAC) permission controls.
            </p>
          </div>
        </div>

        <div className="font-mono text-xs text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg">
          Active Policies: <strong className="text-brand-600">Dynamic Multi-Party RBAC</strong>
        </div>
      </div>

      {/* Main Grid: Assets list on left, Access Control Matrix on right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Asset List */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="text-xs font-bold uppercase font-mono text-slate-500 px-1">
            Registered Digital Assets
          </h3>

          {assets.map((asset) => {
            const isSelected = selectedAsset?.assetId === asset.assetId;
            return (
              <div
                key={asset.assetId}
                onClick={() => handleAssetSelect(asset)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-slate-900 text-white border-brand-500 shadow-lg shadow-slate-900/20'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-semibold ${
                    isSelected ? 'bg-brand-500/30 text-brand-300' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {asset.assetType}
                  </span>
                  <StatusBadge status={asset.status} size="sm" />
                </div>

                <h4 className="font-bold text-sm leading-snug">{asset.title}</h4>
                
                <div className={`mt-3 pt-2.5 border-t text-xs space-y-1 font-mono ${
                  isSelected ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'
                }`}>
                  <div className="flex justify-between">
                    <span>Asset ID:</span>
                    <span className={isSelected ? 'text-slate-200' : 'text-slate-700'}>{asset.assetId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Owner:</span>
                    <span className={isSelected ? 'text-slate-200' : 'text-slate-700'}>{asset.ownerName}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Granular RBAC/ABAC Access Control Matrix */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-6">
          
          {selectedAsset ? (
            <>
              {/* Asset Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-brand-600 font-bold">
                    Access Control Matrix
                  </span>
                  <h3 className="font-bold text-lg text-slate-900">{selectedAsset.title}</h3>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">
                    Asset ID: {selectedAsset.assetId} • Issuer: {selectedAsset.issuer}
                  </p>
                </div>

                <button
                  onClick={handleSavePermissions}
                  disabled={isSaving}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white text-xs font-semibold shadow-md shadow-brand-500/20 transition-all self-start sm:self-auto"
                >
                  {saveSuccess ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
                  <span>{isSaving ? 'Syncing Ledger...' : saveSuccess ? 'Permissions Saved!' : 'Save & Anchor Policy'}</span>
                </button>
              </div>

              {/* Current Access Matrix Table */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold font-mono uppercase text-slate-600">
                    Active Role-Based Permissions (RBAC)
                  </h4>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Dynamic Real-Time Enforcement
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border border-slate-200 rounded-xl overflow-hidden">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold font-mono">
                      <tr>
                        <th className="p-3">Entity & Role</th>
                        <th className="p-3 text-center">View</th>
                        <th className="p-3 text-center">Share</th>
                        <th className="p-3 text-center">Transfer</th>
                        <th className="p-3 text-center">Verify</th>
                        <th className="p-3 text-center">Revoke</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {permissions.map((perm, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                          <td className="p-3">
                            <div className="font-semibold text-slate-800">{perm.entityName}</div>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-semibold ${
                                perm.role === 'OWNER' ? 'bg-blue-100 text-blue-800' :
                                perm.role === 'VERIFIER' ? 'bg-emerald-100 text-emerald-800' :
                                'bg-purple-100 text-purple-800'
                              }`}>
                                {perm.role}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono">{perm.accessLevel}</span>
                            </div>
                          </td>

                          {/* Toggle Switches */}
                          <td className="p-3 text-center">
                            <input
                              type="checkbox"
                              checked={perm.canView}
                              onChange={() => handleTogglePermission(idx, 'canView')}
                              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 cursor-pointer"
                            />
                          </td>

                          <td className="p-3 text-center">
                            <input
                              type="checkbox"
                              checked={perm.canShare}
                              onChange={() => handleTogglePermission(idx, 'canShare')}
                              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 cursor-pointer"
                            />
                          </td>

                          <td className="p-3 text-center">
                            <input
                              type="checkbox"
                              checked={perm.canTransfer}
                              onChange={() => handleTogglePermission(idx, 'canTransfer')}
                              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 cursor-pointer"
                            />
                          </td>

                          <td className="p-3 text-center">
                            <input
                              type="checkbox"
                              checked={perm.canVerify}
                              onChange={() => handleTogglePermission(idx, 'canVerify')}
                              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 cursor-pointer"
                            />
                          </td>

                          <td className="p-3 text-center">
                            <input
                              type="checkbox"
                              checked={perm.canRevoke}
                              onChange={() => handleTogglePermission(idx, 'canRevoke')}
                              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 cursor-pointer"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Cryptographic Asset Metadata */}
              <div className="bg-slate-900 text-slate-300 rounded-xl p-4 text-xs font-mono space-y-2 border border-slate-800">
                <div className="text-brand-400 font-semibold flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>On-Chain Asset Proof Hash</span>
                </div>
                <div className="text-slate-400 truncate">
                  SHA-256: <span className="text-slate-200">{selectedAsset.hash || '3a8829f0e1c2b9a78d65412093847291a823f9012a9c38192837461928374621'}</span>
                </div>
                <div className="text-[11px] text-slate-500">
                  Encrypted Payload stored off-chain. Access tokens validated cryptographically against smart contract policy.
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-slate-400">
              Select an asset on the left to manage access control rules.
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
