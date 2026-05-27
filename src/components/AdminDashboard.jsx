// AdminDashboard.jsx — Full leads admin panel
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GOLD = '#FDB514';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';

const STATUS_COLORS = {
  new:       { bg: 'rgba(99,102,241,0.15)', border: 'rgba(99,102,241,0.4)', text: '#818cf8' },
  contacted: { bg: 'rgba(253,181,20,0.12)', border: `${GOLD}44`,           text: GOLD },
  qualified: { bg: 'rgba(34,197,94,0.12)',  border: 'rgba(34,197,94,0.4)',  text: '#4ade80' },
  converted: { bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.4)', text: '#34d399' },
  lost:      { bg: 'rgba(239,68,68,0.12)',  border: 'rgba(239,68,68,0.4)',  text: '#f87171' },
};

const StatCard = ({ label, value, icon, color }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="rounded-2xl p-6 flex items-center gap-4"
    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
  >
    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
      style={{ background: `${color}18`, border: `1px solid ${color}44` }}>
      {icon}
    </div>
    <div>
      <p className="text-white/40 font-body text-xs uppercase tracking-wider">{label}</p>
      <p className="text-white font-heading italic text-3xl">{value}</p>
    </div>
  </motion.div>
);

const ConversationModal = ({ lead, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[200] flex items-center justify-center p-4"
    style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
    onClick={e => e.target === e.currentTarget && onClose()}
  >
    <motion.div
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.9, y: 20 }}
      className="w-full max-w-2xl max-h-[80vh] flex flex-col rounded-3xl overflow-hidden"
      style={{ background: '#0A0A0F', border: `1px solid ${GOLD}33`, boxShadow: `0 30px 80px rgba(0,0,0,0.8)` }}
    >
      {/* Header */}
      <div className="p-6 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div>
          <h3 className="font-heading italic text-white text-2xl">{lead.name || 'Anonymous'}</h3>
          <p className="text-white/40 font-body text-sm">{lead.email} • {lead.phone}</p>
        </div>
        <button onClick={onClose}
          className="w-9 h-9 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/05 transition-all">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
          </svg>
        </button>
      </div>

      {/* Lead details */}
      <div className="p-6 grid grid-cols-2 gap-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        {[
          ['Service Interest', lead.serviceInterest],
          ['Business', lead.businessName],
          ['Budget', lead.budget],
          ['Timeline', lead.timeline],
          ['Language', lead.language],
          ['Source', lead.source],
        ].filter(([, v]) => v).map(([label, val]) => (
          <div key={label}>
            <p className="text-white/30 font-body text-[10px] uppercase tracking-wider">{label}</p>
            <p className="text-white font-body text-sm">{val}</p>
          </div>
        ))}
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto p-6">
        <p className="text-white/40 font-body text-xs uppercase tracking-wider mb-4">Conversation</p>
        {lead.messages && lead.messages.length > 0 ? (
          <div className="flex flex-col gap-3">
            {lead.messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className="max-w-[80%] rounded-2xl px-4 py-3 font-body text-sm leading-relaxed"
                  style={msg.role === 'user'
                    ? { background: `${GOLD}22`, border: `1px solid ${GOLD}33`, color: '#fff' }
                    : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.8)' }
                  }>
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-white/30 font-body text-sm italic">{lead.conversationSummary || 'No conversation recorded.'}</p>
        )}
      </div>
    </motion.div>
  </motion.div>
);

const AdminDashboard = () => {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, qualified: 0, converted: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterService, setFilterService] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [dbConnected, setDbConnected] = useState(false);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (filterStatus) params.set('status', filterStatus);
      if (filterService) params.set('service', filterService);

      const res = await fetch(`${BACKEND_URL}/api/leads?${params}`);
      const data = await res.json();
      if (data.success) {
        setLeads(data.leads || []);
        setStats(data.stats || { total: 0, new: 0, qualified: 0, converted: 0 });
        setDbConnected(data.dbConnected);
      }
    } catch {
      setDbConnected(false);
    } finally {
      setLoading(false);
    }
  }, [search, filterStatus, filterService]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  const updateStatus = async (id, status) => {
    try {
      await fetch(`${BACKEND_URL}/api/leads/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      fetchLeads();
    } catch (e) { console.error(e); }
  };

  const deleteLead = async (id) => {
    if (!window.confirm('Delete this lead? This cannot be undone.')) return;
    try {
      await fetch(`${BACKEND_URL}/api/leads/${id}`, { method: 'DELETE' });
      fetchLeads();
    } catch (e) { console.error(e); }
  };

  const exportCSV = () => {
    const headers = ['Name','Email','Phone','Business','Service','Budget','Timeline','Status','Date'];
    const rows = leads.map(l => [
      l.name || '', l.email || '', l.phone || '', l.businessName || '',
      l.serviceInterest || '', l.budget || '', l.timeline || '', l.status,
      new Date(l.createdAt).toLocaleDateString()
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `websiteclub-leads-${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="min-h-screen" style={{ background: '#050505' }}>
      {/* Header */}
      <div className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between"
        style={{ background: 'rgba(5,5,5,0.95)', borderBottom: `1px solid ${GOLD}22`, backdropFilter: 'blur(20px)' }}>
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: `${GOLD}22`, border: `1px solid ${GOLD}44` }}>
            <span className="font-heading italic text-lg" style={{ color: GOLD }}>W</span>
          </div>
          <div>
            <h1 className="font-heading italic text-white text-xl">WebsiteClub Admin</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full" style={{
                background: dbConnected ? '#22c55e' : '#ef4444',
                boxShadow: dbConnected ? '0 0 6px #22c55e' : 'none'
              }} />
              <p className="text-white/30 font-body text-[10px] uppercase tracking-wider">
                {dbConnected ? 'DB Connected' : 'DB Offline — Set MONGO_URI in server/.env'}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={exportCSV}
            className="px-5 py-2.5 rounded-full font-body font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
            style={{ background: `${GOLD}22`, border: `1px solid ${GOLD}44`, color: GOLD }}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
            </svg>
            Export CSV
          </button>
          <button onClick={() => window.location.href = '/'}
            className="px-5 py-2.5 rounded-full font-body font-bold text-xs uppercase tracking-wider text-white/50 hover:text-white transition-all"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
            ← Back to Site
          </button>
        </div>
      </div>

      <div className="p-6 max-w-[1400px] mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Leads" value={stats.total} icon="📊" color={GOLD} />
          <StatCard label="New Leads" value={stats.new} icon="🆕" color="#818cf8" />
          <StatCard label="Qualified" value={stats.qualified} icon="✅" color="#4ade80" />
          <StatCard label="Converted" value={stats.converted} icon="💰" color="#34d399" />
        </div>

        {/* Filters */}
        <div className="rounded-2xl p-5 mb-6 flex flex-col md:flex-row gap-4"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <input
            type="text"
            placeholder="🔍 Search by name, email, phone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/25 focus:outline-none focus:border-[#FDB514]/50 transition-colors"
          />
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
            className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-[#FDB514]/50 transition-colors appearance-none min-w-[160px]">
            <option value="">All Statuses</option>
            {['new','contacted','qualified','converted','lost'].map(s => (
              <option key={s} value={s} className="capitalize bg-[#050505]">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
          <select value={filterService} onChange={e => setFilterService(e.target.value)}
            className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-[#FDB514]/50 transition-colors appearance-none min-w-[200px]">
            <option value="">All Services</option>
            {['Business Website Design','Landing Page Design','E-commerce Website','Portfolio Website','SEO Optimized Website','MERN Stack Website','Admin Dashboard Development','AI Chatbot Integration','WhatsApp Bot Integration','Voice AI Receptionist','High-Converting Funnel','Website Maintenance'].map(s => (
              <option key={s} value={s} className="bg-[#050505]">{s}</option>
            ))}
          </select>
          <button onClick={fetchLeads}
            className="px-6 py-3 rounded-xl font-body font-bold text-xs uppercase tracking-wider text-black transition-all flex-shrink-0"
            style={{ background: `linear-gradient(90deg, ${GOLD}, #FDE08B)` }}>
            Apply
          </button>
        </div>

        {/* Leads Table */}
        <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
          {/* Table header */}
          <div className="grid grid-cols-[1fr_1.2fr_1fr_1fr_1.2fr_auto] gap-4 px-6 py-4 font-body text-[10px] uppercase tracking-widest text-white/30"
            style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <span>Name</span>
            <span>Contact</span>
            <span>Service</span>
            <span>Budget</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {/* Table rows */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="flex gap-2">
                {[0,1,2].map(i => (
                  <motion.div key={i} className="w-3 h-3 rounded-full"
                    style={{ background: GOLD }}
                    animate={{ opacity: [0.3,1,0.3], scale: [0.8,1,0.8] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </div>
          ) : leads.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-5xl mb-4">📭</div>
              <p className="text-white/40 font-body">
                {dbConnected ? 'No leads found. Adjust filters or start capturing leads!' : 'Database not connected. Set MONGO_URI in server/.env'}
              </p>
            </div>
          ) : (
            leads.map((lead, i) => {
              const sc = STATUS_COLORS[lead.status] || STATUS_COLORS.new;
              return (
                <motion.div
                  key={lead._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="grid grid-cols-[1fr_1.2fr_1fr_1fr_1.2fr_auto] gap-4 px-6 py-4 items-center group hover:bg-white/[0.02] transition-colors"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                >
                  <div>
                    <p className="text-white font-body text-sm font-medium">{lead.name || '—'}</p>
                    <p className="text-white/30 font-body text-xs">{lead.businessName || ''}</p>
                  </div>
                  <div>
                    <p className="text-white/70 font-body text-xs">{lead.email || '—'}</p>
                    <p className="text-white/50 font-body text-xs">{lead.phone || ''}</p>
                  </div>
                  <p className="text-white/60 font-body text-xs leading-snug">{lead.serviceInterest || '—'}</p>
                  <p className="text-white/60 font-body text-xs">{lead.budget || '—'}</p>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full font-body text-[11px] font-semibold capitalize flex-shrink-0"
                      style={{ background: sc.bg, border: `1px solid ${sc.border}`, color: sc.text }}>
                      {lead.status}
                    </span>
                    <select
                      value={lead.status}
                      onChange={e => updateStatus(lead._id, e.target.value)}
                      className="bg-transparent text-white/30 font-body text-[10px] focus:outline-none cursor-pointer appearance-none"
                      title="Change status"
                    >
                      {['new','contacted','qualified','converted','lost'].map(s => (
                        <option key={s} value={s} className="bg-[#050505] capitalize">{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedLead(lead)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white transition-all"
                      style={{ background: 'rgba(255,255,255,0.05)' }}
                      title="View conversation"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                      </svg>
                    </button>
                    <button
                      onClick={() => deleteLead(lead._id)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-red-400 transition-all"
                      style={{ background: 'rgba(255,255,255,0.03)' }}
                      title="Delete lead"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                      </svg>
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

        <p className="text-center text-white/20 font-body text-xs mt-6">
          © {new Date().getFullYear()} WebsiteClub Admin Dashboard
        </p>
      </div>

      {/* Conversation Modal */}
      <AnimatePresence>
        {selectedLead && (
          <ConversationModal lead={selectedLead} onClose={() => setSelectedLead(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
