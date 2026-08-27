import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Clock, ShieldCheck, Database } from 'lucide-react';

export const StatusBadge = ({ status, size = 'sm', showIcon = true }) => {
  const normalized = (status || 'UNKNOWN').toUpperCase();

  const configs = {
    VERIFIED: {
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      icon: CheckCircle2,
      label: 'VERIFIED'
    },
    VALID: {
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      icon: CheckCircle2,
      label: 'VALID'
    },
    ACTIVE: {
      bg: 'bg-blue-50 text-blue-700 border-blue-200',
      icon: ShieldCheck,
      label: 'ACTIVE'
    },
    CONFIRMED: {
      bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      icon: Database,
      label: 'CONFIRMED'
    },
    ACCREDITED: {
      bg: 'bg-purple-50 text-purple-700 border-purple-200',
      icon: ShieldCheck,
      label: 'ACCREDITED'
    },
    AUTHORIZED: {
      bg: 'bg-sky-50 text-sky-700 border-sky-200',
      icon: ShieldCheck,
      label: 'AUTHORIZED'
    },
    PENDING: {
      bg: 'bg-amber-50 text-amber-700 border-amber-200',
      icon: Clock,
      label: 'PENDING'
    },
    REVOKED: {
      bg: 'bg-rose-50 text-rose-700 border-rose-200',
      icon: XCircle,
      label: 'REVOKED'
    },
    REJECTED: {
      bg: 'bg-rose-50 text-rose-700 border-rose-200',
      icon: XCircle,
      label: 'REJECTED'
    },
    WARNING: {
      bg: 'bg-amber-50 text-amber-700 border-amber-200',
      icon: AlertTriangle,
      label: 'WARNING'
    }
  };

  const config = configs[normalized] || {
    bg: 'bg-slate-50 text-slate-700 border-slate-200',
    icon: Clock,
    label: normalized
  };

  const Icon = config.icon;
  const sizeClasses = size === 'lg' ? 'px-3 py-1 text-xs font-semibold' : 'px-2.5 py-0.5 text-xs font-medium';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border ${config.bg} ${sizeClasses}`}>
      {showIcon && <Icon className={size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />}
      <span>{config.label}</span>
    </span>
  );
};
