import React from 'react';

const configs = {
  New: { dot: 'bg-violet-400', text: 'text-violet-400', bg: 'bg-violet-500/8 border-violet-500/20' },
  Contacted: { dot: 'bg-amber-400', text: 'text-amber-400', bg: 'bg-amber-500/8 border-amber-500/20' },
  Converted: { dot: 'bg-emerald-400', text: 'text-emerald-400', bg: 'bg-emerald-500/8 border-emerald-500/20' },
};

export default function StatusBadge({ status }) {
  const c = configs[status] || configs.New;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${c.bg} ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {status}
    </span>
  );
}
