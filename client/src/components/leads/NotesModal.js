import React, { useState } from 'react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

export default function NotesModal({ lead, onClose, onAddNote }) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!text.trim()) { toast.error('Note cannot be empty'); return; }
    setLoading(true);
    try {
      await onAddNote(lead._id, text.trim());
      setText('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add note');
    } finally {
      setLoading(false);
    }
  };

  const statusColor = { New: 'text-violet-400 bg-violet-500/10 border-violet-500/20', Contacted: 'text-amber-400 bg-amber-500/10 border-amber-500/20', Converted: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl w-full max-w-lg animate-slide-up flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-start justify-between px-6 py-5 border-b border-slate-800 flex-shrink-0">
          <div>
            <h3 className="font-display font-700 text-white text-base">{lead.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-slate-500">{lead.email}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${statusColor[lead.status]}`}>
                {lead.status}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Notes list */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {lead.notes && lead.notes.length > 0 ? (
            lead.notes.map((note, i) => (
              <div key={i} className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 animate-fade-in">
                <p className="text-sm text-slate-300 leading-relaxed">{note.text}</p>
                <p className="text-xs text-slate-600 mt-2 flex items-center gap-1.5">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {format(new Date(note.createdAt), 'MMM d, yyyy · h:mm a')}
                </p>
              </div>
            ))
          ) : (
            <div className="text-center py-10">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-3">
                <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <p className="text-sm text-slate-600">No notes yet</p>
              <p className="text-xs text-slate-700 mt-1">Add the first note below</p>
            </div>
          )}
        </div>

        {/* Add note form */}
        <div className="px-6 py-4 border-t border-slate-800 flex-shrink-0">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Write a note about this lead..."
              rows={2}
              className="flex-1 bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30 resize-none"
              onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit(e); }}
            />
            <button
              type="submit"
              disabled={loading || !text.trim()}
              className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium transition-all flex-shrink-0 self-start mt-0.5"
            >
              {loading
                ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>}
            </button>
          </form>
          <p className="text-xs text-slate-700 mt-1.5">Press Ctrl+Enter to send</p>
        </div>
      </div>
    </div>
  );
}
