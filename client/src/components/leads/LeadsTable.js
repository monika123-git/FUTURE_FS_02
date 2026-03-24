import React, { useState, useRef, useEffect } from 'react';
import { format } from 'date-fns';
import StatusBadge from './StatusBadge';
import toast from 'react-hot-toast';

const SOURCES = ['Website', 'Referral', 'Social Media', 'Cold Call', 'Email Campaign', 'Event', 'Other'];
const STATUSES = ['New', 'Contacted', 'Converted'];

function StatusDropdown({ lead, onUpdate }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const change = async (status) => {
    if (status === lead.status) { setOpen(false); return; }
    setLoading(true);
    try {
      await onUpdate(lead._id, { ...lead, status });
    } catch (err) {
      toast.error('Failed to update status');
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        disabled={loading}
        className="flex items-center gap-1 group"
      >
        <StatusBadge status={lead.status} />
        {loading
          ? <div className="w-3 h-3 border border-slate-600 border-t-slate-400 rounded-full animate-spin" />
          : <svg className={`w-3 h-3 text-slate-600 group-hover:text-slate-400 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>}
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1.5 z-20 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1 min-w-[130px] animate-fade-in">
          {STATUSES.map(s => (
            <button
              key={s}
              onClick={() => change(s)}
              className={`w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-slate-800 transition-colors ${s === lead.status ? 'text-brand-400' : 'text-slate-400'}`}
            >
              <StatusBadge status={s} />
              {s === lead.status && <svg className="w-3 h-3 ml-auto text-brand-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function EditModal({ lead, onClose, onUpdate }) {
  const [form, setForm] = useState({ name: lead.name, email: lead.email, phone: lead.phone || '', source: lead.source, status: lead.status });
  const [loading, setLoading] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setLoading(true);
    try {
      await onUpdate(lead._id, form);
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl w-full max-w-md animate-slide-up">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
          <h3 className="font-display font-700 text-white">Edit Lead</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {[['Name', 'name', 'text'], ['Email', 'email', 'email'], ['Phone', 'phone', 'tel']].map(([label, key, type]) => (
            <div key={key}>
              <label className="block text-xs font-medium text-slate-400 mb-1.5 tracking-wide uppercase">{label}</label>
              <input type={type} value={form[key]} onChange={e => set(key, e.target.value)}
                className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30" />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-4">
            {[['Source', 'source', SOURCES], ['Status', 'status', STATUSES]].map(([label, key, opts]) => (
              <div key={key}>
                <label className="block text-xs font-medium text-slate-400 mb-1.5 tracking-wide uppercase">{label}</label>
                <select value={form[key]} onChange={e => set(key, e.target.value)}
                  className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30">
                  {opts.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-slate-200 text-sm">Cancel</button>
            <button type="submit" disabled={loading} className="flex-1 px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-display font-600 flex items-center justify-center gap-2">
              {loading ? <><div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</> : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function LeadsTable({ leads, loading, onUpdate, onDelete, onViewNotes }) {
  const [editLead, setEditLead] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const sourceIcon = (source) => {
    const icons = {
      Website: '🌐', Referral: '🤝', 'Social Media': '📱', 'Cold Call': '📞',
      'Email Campaign': '📧', Event: '🎪', Other: '⚡'
    };
    return icons[source] || '⚡';
  };

  if (loading) {
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden">
        <div className="animate-pulse">
          <div className="border-b border-slate-800 px-6 py-4 flex gap-4">
            {[1,2,3,4,5,6].map(i => <div key={i} className="h-3 bg-slate-800 rounded flex-1" />)}
          </div>
          {[1,2,3,4,5].map(i => (
            <div key={i} className="px-6 py-4 border-b border-slate-800/50 flex gap-4 items-center">
              <div className="w-8 h-8 rounded-full bg-slate-800" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3 bg-slate-800 rounded w-32" />
                <div className="h-2.5 bg-slate-800/60 rounded w-44" />
              </div>
              {[1,2,3,4].map(j => <div key={j} className="h-3 bg-slate-800 rounded w-20" />)}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!leads.length) {
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center py-20">
        <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mb-4">
          <svg className="w-7 h-7 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
          </svg>
        </div>
        <p className="text-slate-400 font-medium">No leads found</p>
        <p className="text-slate-600 text-sm mt-1">Try adjusting your filters or add a new lead</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden">
        {/* Desktop table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left px-6 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">Lead</th>
                <th className="text-left px-4 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">Phone</th>
                <th className="text-left px-4 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider hidden lg:table-cell">Source</th>
                <th className="text-left px-4 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider hidden lg:table-cell">Created</th>
                <th className="text-left px-4 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider hidden sm:table-cell">Notes</th>
                <th className="text-right px-6 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {leads.map((lead, i) => (
                <tr key={lead._id} className="group hover:bg-slate-800/20 transition-colors animate-fade-in" style={{ animationDelay: `${i * 30}ms` }}>
                  {/* Lead name + email */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500/20 to-brand-600/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-brand-400 text-xs font-display font-700">
                          {lead.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200">{lead.name}</p>
                        <p className="text-xs text-slate-500">{lead.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-400 hidden md:table-cell">{lead.phone || <span className="text-slate-700">—</span>}</td>
                  <td className="px-4 py-4 hidden lg:table-cell">
                    <span className="text-sm text-slate-400 flex items-center gap-1.5">
                      <span>{sourceIcon(lead.source)}</span>
                      {lead.source}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <StatusDropdown lead={lead} onUpdate={onUpdate} />
                  </td>
                  <td className="px-4 py-4 text-xs text-slate-500 hidden lg:table-cell whitespace-nowrap">
                    {format(new Date(lead.createdAt), 'MMM d, yyyy')}
                  </td>
                  <td className="px-4 py-4 hidden sm:table-cell">
                    <button
                      onClick={() => onViewNotes(lead)}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/60 hover:border-slate-600 text-xs text-slate-400 hover:text-slate-200 transition-all"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                      </svg>
                      {lead.notes?.length || 0}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setEditLead(lead)}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-slate-300 hover:bg-slate-700/60 transition-all"
                        title="Edit"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                        </svg>
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(lead)}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-500/8 transition-all"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit modal */}
      {editLead && <EditModal lead={editLead} onClose={() => setEditLead(null)} onUpdate={onUpdate} />}

      {/* Delete confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
          <div className="relative bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-slide-up">
            <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>
            <h3 className="font-display font-700 text-white mb-1">Delete Lead?</h3>
            <p className="text-slate-400 text-sm mb-5">This will permanently delete <strong className="text-slate-200">{deleteConfirm.name}</strong> and all their notes.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 px-4 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-slate-200 text-sm">Cancel</button>
              <button
                onClick={async () => { await onDelete(deleteConfirm._id); setDeleteConfirm(null); }}
                className="flex-1 px-4 py-2.5 rounded-xl bg-red-500/80 hover:bg-red-500 text-white text-sm font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
