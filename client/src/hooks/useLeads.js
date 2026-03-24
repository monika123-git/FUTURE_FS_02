import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

export const useLeads = () => {
  const [leads, setLeads] = useState([]);
  const [analytics, setAnalytics] = useState({ total: 0, converted: 0, contacted: 0, conversionRate: 0 });
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 10, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', status: 'All', page: 1 });

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: filters.page, limit: 10 };
      if (filters.search) params.search = filters.search;
      if (filters.status !== 'All') params.status = filters.status;

      const res = await api.get('/leads', { params });
      setLeads(res.data.leads);
      setAnalytics(res.data.analytics);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  const addLead = async (data) => {
    const res = await api.post('/leads', data);
    toast.success('Lead added successfully!');
    fetchLeads();
    return res.data.lead;
  };

  const updateLead = async (id, data) => {
    const res = await api.put(`/leads/${id}`, data);
    toast.success('Lead updated!');
    fetchLeads();
    return res.data.lead;
  };

  const deleteLead = async (id) => {
    await api.delete(`/leads/${id}`);
    toast.success('Lead deleted');
    fetchLeads();
  };

  const addNote = async (id, text) => {
    const res = await api.post(`/leads/${id}/notes`, { text });
    toast.success('Note added!');
    fetchLeads();
    return res.data.lead;
  };

  const exportCSV = () => {
    const token = localStorage.getItem('crm_token');
    const url = `${process.env.REACT_APP_API_URL || '/api'}/leads/export/csv`;
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'leads.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
    toast.success('Exporting leads...');
  };

  return {
    leads, analytics, pagination, loading, filters,
    setFilters, addLead, updateLead, deleteLead, addNote, exportCSV, refetch: fetchLeads
  };
};
