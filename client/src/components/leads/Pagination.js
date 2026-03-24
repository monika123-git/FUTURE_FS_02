import React from 'react';

export default function Pagination({ pagination, onPage }) {
  const { page, pages, total, limit } = pagination;
  if (pages <= 1) return null;

  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const getPages = () => {
    const arr = [];
    const delta = 1;
    for (let i = Math.max(2, page - delta); i <= Math.min(pages - 1, page + delta); i++) arr.push(i);
    if (page - delta > 2) arr.unshift('...');
    if (page + delta < pages - 1) arr.push('...');
    arr.unshift(1);
    if (pages > 1) arr.push(pages);
    return arr;
  };

  return (
    <div className="flex items-center justify-between px-2 py-3">
      <p className="text-xs text-slate-500">
        Showing <span className="text-slate-400">{start}–{end}</span> of <span className="text-slate-400">{total}</span> leads
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {getPages().map((p, i) => (
          p === '...'
            ? <span key={`e${i}`} className="px-2 text-slate-600 text-sm">…</span>
            : <button
                key={p}
                onClick={() => onPage(p)}
                className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${
                  p === page
                    ? 'bg-brand-500 text-white'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
                }`}
              >{p}</button>
        ))}

        <button
          onClick={() => onPage(page + 1)}
          disabled={page === pages}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
