import React, { useState, useCallback } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import AnalyticsCards from '../components/dashboard/AnalyticsCards';
import LeadsTable from '../components/leads/LeadsTable';
import AddLeadModal from '../components/leads/AddLeadModal';
import NotesModal from '../components/leads/NotesModal';
import Pagination from '../components/leads/Pagination';
import { useLeads } from '../hooks/useLeads';

const STATUS_FILTERS = ['All', 'New', 'Contacted', 'Converted'];

export default function DashboardPage() {
  const [activePage, setActivePage] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [notesLead, setNotesLead] = useState(null);
  const [searchInput, setSearchInput] = useState('');

  const {
    leads, analytics, pagination, loading, filters, setFilters,
    addLead, updateLead, deleteLead, addNote, exportCSV
  } = useLeads();

  // Debounced search
  const handleSearch = useCallback((val) => {
    setSearchInput(val);
    const timeout = setTimeout(() => {
      setFilters(f => ({ ...f, search: val, page: 1 }));
    }, 350);
    return () => clearTimeout(timeout);
  }, [setFilters]);

  const handleAddNote = async (id, text) => {
    const updated = await addNote(id, text);
    // Update the modal lead with fresh data
    if (notesLead && notesLead._id === id) {
      setNotesLead(updated);
    }
    return updated;
  };

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar active={activePage} setActive={setActivePage} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar active={activePage} setMobileOpen={setMobileOpen} />

        <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-auto">
          {/* Analytics */}
          <section>
            <AnalyticsCards analytics={analytics} />
          </section>

          {/* Leads section */}
          <section className="space-y-4">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search */}
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                </span>
                <input
                  type="text"
                  value={searchInput}
                  onChange={e => handleSearch(e.target.value)}
                  placeholder="Search by name, email or phone..."
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
                />
                {searchInput && (
                  <button onClick={() => handleSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Status filter */}
              <div className="flex gap-1 bg-slate-900/60 border border-slate-800 rounded-xl p-1">
                {STATUS_FILTERS.map(s => (
                  <button
                    key={s}
                    onClick={() => setFilters(f => ({ ...f, status: s, page: 1 }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      filters.status === s
                        ? 'bg-brand-500/20 text-brand-400 border border-brand-500/30'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={exportCSV}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-slate-200 hover:border-slate-600 text-sm transition-all"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  <span className="hidden sm:inline">Export</span>
                </button>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-display font-600 transition-all shadow-lg shadow-brand-500/10"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  Add Lead
                </button>
              </div>
            </div>

            {/* Table */}
            <LeadsTable
              leads={leads}
              loading={loading}
              onUpdate={updateLead}
              onDelete={deleteLead}
              onViewNotes={setNotesLead}
            />

            {/* Pagination */}
            <Pagination
              pagination={pagination}
              onPage={(p) => setFilters(f => ({ ...f, page: p }))}
            />
          </section>
        </main>
      </div>

      {/* Modals */}
      {showAddModal && <AddLeadModal onClose={() => setShowAddModal(false)} onAdd={addLead} />}
      {notesLead && <NotesModal lead={notesLead} onClose={() => setNotesLead(null)} onAddNote={handleAddNote} />}
    </div>
  );
}
