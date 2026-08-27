import React, { useState, useEffect } from 'react';
import { FolderLock, Shield, Eye, Lock, CheckCircle2 } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../../components/StatusBadge';

export const VerifierAssets = () => {
  const { currentUser } = useAuth();
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const res = await api.getDigitalAssets();
        if (res?.assets) setAssets(res.assets);
      } catch (e) {
        console.error(e);
      }
    };
    fetchAssets();
  }, []);

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <FolderLock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Authorized Digital Asset Access</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Inspect citizen digital assets permitted under RBAC / ABAC policies.
            </p>
          </div>
        </div>

        <span className="text-xs font-mono bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700">
          Organization DID: <strong className="text-slate-900">{currentUser.did}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assets.map((asset) => {
          const userPerm = asset.permissions?.find(p => p.role === 'VERIFIER') || {
            canView: true,
            canVerify: true,
            accessLevel: 'Selective Disclosure'
          };

          return (
            <div key={asset.assetId} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                    {asset.assetType}
                  </span>
                  <h3 className="font-bold text-base text-slate-900 mt-0.5">{asset.title}</h3>
                </div>
                <StatusBadge status={asset.status} size="sm" />
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-500">Asset ID:</span>
                  <span className="text-slate-800 font-semibold">{asset.assetId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Owner:</span>
                  <span className="text-slate-800">{asset.ownerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Issuer Authority:</span>
                  <span className="text-slate-800">{asset.issuer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Your Access Level:</span>
                  <span className="text-emerald-700 font-bold">{userPerm.accessLevel}</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-400 font-mono">SHA-256 State Anchored</span>
                <button
                  onClick={() => alert(`Accessing encrypted ledger proof for ${asset.assetId}. Permission verified.`)}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Asset Proof</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
