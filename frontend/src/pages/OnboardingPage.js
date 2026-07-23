import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/api';

const statusBadge = (status) => {
  const map = {
    'Initiated': 'badge badge-progress',
    'Onboarded': 'badge badge-completed',
    'Pending':   'badge badge-pending',
  };
  return <span className={map[status] || 'badge'}>{status}</span>;
};

/* ══════════════════════════════════
   Action Menu Component
══════════════════════════════════ */
function ActionMenu({ row, onView, onEdit, onSendEmail, onDelete }) {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState({});
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (
        menuRef.current && !menuRef.current.contains(e.target) &&
        btnRef.current && !btnRef.current.contains(e.target)
      ) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleOpen = () => {
    if (!open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      const menuHeight = 168;
      const menuWidth  = 180;
      const spaceBelow = window.innerHeight - rect.bottom;

      let top  = spaceBelow < menuHeight
        ? rect.top  + window.scrollY - menuHeight - 4
        : rect.bottom + window.scrollY + 4;
      let left = rect.right + window.scrollX - menuWidth;

      if (left < 0) left = rect.left + window.scrollX;

      setMenuStyle({ top, left });
    }
    setOpen(prev => !prev);
  };

  const items = [
    { icon: '👁️', label: 'View Details', action: () => { onView(row);       setOpen(false); } },
    { icon: '✏️', label: 'Edit',         action: () => { onEdit(row);       setOpen(false); } },
    { icon: '📧', label: 'Send Email',   action: () => { onSendEmail(row);  setOpen(false); } },
    { icon: '🗑️', label: 'Delete',       action: () => { onDelete(row._id); setOpen(false); }, danger: true },
  ];

  return (
    <>
      <button ref={btnRef} onClick={handleOpen} style={{
        background: 'none', border: 'none', cursor: 'pointer',
        fontSize: 20, color: '#555', padding: '2px 8px', borderRadius: 4, lineHeight: 1
      }}>⋮</button>

      {open && (
        <div ref={menuRef} style={{
          position: 'fixed', top: menuStyle.top, left: menuStyle.left,
          zIndex: 99999, background: '#fff', border: '1px solid #e0e0e0',
          borderRadius: 8, boxShadow: '0 4px 24px rgba(0,0,0,0.15)',
          minWidth: 180, overflow: 'hidden'
        }}>
          {items.map(item => (
            <div key={item.label} onClick={item.action} style={{
              padding: '10px 16px', cursor: 'pointer', fontSize: 13,
              color: item.danger ? '#dc2626' : '#333',
              display: 'flex', alignItems: 'center', gap: 10,
              borderBottom: '1px solid #f5f5f5'
            }}
              onMouseEnter={e => e.currentTarget.style.background = '#f9f9f9'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span>{item.icon}</span> {item.label}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/* ══════════════════════════════════
   SECTION 1 – New Onboarding List
══════════════════════════════════ */
function NewOnboardingList({ onSaved }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    location: '', personId: '', emailId: '', status: 'Initiated'
  });

  const openAdd = () => {
    setForm({ location: '', personId: '', emailId: '', status: 'Initiated' });
    setShowModal(true);
  };

  const save = async () => {
    if (!form.location || !form.personId || !form.emailId) {
      alert('Please fill Location, Person ID and Email!');
      return;
    }
    try {
      const res = await axios.post(`${API}/onboarding`, {
        location: form.location,
        personId: form.personId,
        emailId:  form.emailId,
        status:   'Initiated'
      });
      setShowModal(false);
      onSaved(res.data); // ← pass newly created record
    } catch(e) {
      alert(e.response?.data?.error || 'Error saving');
    }
  };

  return (
    <div>
      <div className="section-toolbar" style={{ justifyContent: 'flex-end' }}>
        <button className="btn-primary" onClick={openAdd}>+ Add Employee</button>
      </div>
      <div style={{ textAlign: 'center', padding: '28px 20px', color: '#aaa', fontSize: 13 }}>
        Click <strong>+ Add Employee</strong> to create a new onboarding entry.<br />
        The details will appear in the <strong>Documentation Status</strong> section below.
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal-box">
            <div className="modal-title">Add New Employee</div>
            <div className="form-grid">
              <div className="form-group">
                <label>Location *</label>
                <input value={form.location} onChange={e => setForm({...form, location: e.target.value})} placeholder="e.g. Chennai, Tamil Nadu" />
              </div>
              <div className="form-group">
                <label>Person ID *</label>
                <input value={form.personId} onChange={e => setForm({...form, personId: e.target.value})} placeholder="e.g. 1077397" />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" value={form.emailId} onChange={e => setForm({...form, emailId: e.target.value})} placeholder="email@company.com" />
              </div>
              <div className="form-group">
                <label>Status</label>
                <div style={{
                  padding: '9px 12px', border: '1px solid #e0e0e0',
                  borderRadius: '6px', fontSize: '13px',
                  color: '#333', background: '#f9f9f9', cursor: 'not-allowed'
                }}>Initiated</div>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={save}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════
   SECTION 2 – Documentation Status
══════════════════════════════════ */
function DocumentationStatus({ refreshTrigger, newRecord }) {
  const [allRows, setAllRows]       = useState([]);
  const [displayRows, setDisplayRows] = useState([]); // what table shows
  const [isFiltered, setIsFiltered] = useState(false); // true = showing only new record
  const [search, setSearch]         = useState('');
  const [checkedIds, setCheckedIds] = useState([]);
  const [sending, setSending]       = useState(false);
  const [viewRow, setViewRow]       = useState(null);
  const [editRow, setEditRow]       = useState(null);
  const [editForm, setEditForm]     = useState({});

  const fetchRows = async () => {
    try {
      const r = await axios.get(`${API}/onboarding`);
      setAllRows(r.data);
      // If not filtered, show all
      if (!isFiltered) setDisplayRows(r.data);
    } catch { setAllRows([]); setDisplayRows([]); }
  };

  // On mount / normal refresh → show all
  useEffect(() => {
    fetchRows();
    setIsFiltered(false);
  }, [refreshTrigger]);

  // When new record created → show only that + auto select it
  useEffect(() => {
    if (newRecord) {
      setDisplayRows([newRecord]);       // show only new record
      setCheckedIds([newRecord._id]);    // auto select it
      setIsFiltered(true);               // mark as filtered
    }
  }, [newRecord]);

  // On page reload/refresh → show all (isFiltered resets to false)
  useEffect(() => {
    const handleUnload = () => setIsFiltered(false);
    window.addEventListener('beforeunload', handleUnload);
    return () => window.removeEventListener('beforeunload', handleUnload);
  }, []);

  const toggleCheck = (id) => {
    setCheckedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleView      = (row) => setViewRow(row);
  const handleEdit      = (row) => { setEditRow(row); setEditForm({ location: row.location||'', personId: row.personId||'', emailId: row.emailId||'', status: row.status||'Initiated' }); };

  const saveEdit = async () => {
    try {
      await axios.put(`${API}/onboarding/${editRow._id}`, editForm);
      setEditRow(null);
      // refresh all rows but keep filter state
      const r = await axios.get(`${API}/onboarding`);
      setAllRows(r.data);
      if (!isFiltered) setDisplayRows(r.data);
    } catch(e) { alert(e.response?.data?.error || 'Error updating'); }
  };

  const handleSendEmail = async (row) => {
    try {
      await axios.post(`${API}/email/send-onboarding`, {
        _id: row._id, emailId: row.emailId, personId: row.personId, location: row.location
      });
      alert(`✅ Auth code sent to ${row.emailId} successfully!`);
      fetchRows();
    } catch { alert('Failed to send email. Check backend!'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    await axios.delete(`${API}/onboarding/${id}`);
    const r = await axios.get(`${API}/onboarding`);
    setAllRows(r.data);
    setDisplayRows(r.data);
    setIsFiltered(false);
  };

  const sendEmails = async () => {
    if (checkedIds.length === 0) { alert('Please select at least one employee!'); return; }
    setSending(true);
    const selected = displayRows.filter(r => checkedIds.includes(r._id));
    try {
      for (const emp of selected) {
        await axios.post(`${API}/email/send-onboarding`, {
          _id: emp._id, emailId: emp.emailId, personId: emp.personId, location: emp.location
        });
      }
      alert(`✅ Auth code sent to ${selected.length} employee(s)!`);
      setCheckedIds([]);
      fetchRows();
    } catch { alert('Failed to send email. Check backend!'); }
    setSending(false);
  };

  const filtered = displayRows.filter(r =>
    r.location?.toLowerCase().includes(search.toLowerCase()) ||
    r.personId?.toLowerCase().includes(search.toLowerCase()) ||
    r.emailId?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Info banner when showing only new record */}
      {isFiltered && (
        <div style={{
          background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 6,
          padding: '8px 14px', marginBottom: 12, fontSize: 12, color: '#16a34a',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <span>✅ New employee added and auto-selected below.</span>
          <span
            onClick={() => { setDisplayRows(allRows); setIsFiltered(false); setCheckedIds([]); }}
            style={{ cursor: 'pointer', fontWeight: 600, textDecoration: 'underline' }}
          >Show All</span>
        </div>
      )}

      <div className="section-toolbar">
        <input
          className="search-box"
          placeholder="Search location, person ID, email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="data-table-wrapper">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: 32 }}>📄</div>
            <p>No records yet. Add an employee using the section above.</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Select</th>
                <th>Location</th>
                <th>Person ID</th>
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row._id} style={{ background: checkedIds.includes(row._id) ? '#f5f3ff' : 'transparent' }}>
                  <td>
                    <input
                      type="checkbox"
                      checked={checkedIds.includes(row._id)}
                      onChange={() => toggleCheck(row._id)}
                      style={{ cursor: 'pointer', width: 15, height: 15 }}
                    />
                  </td>
                  <td>{row.location || '—'}</td>
                  <td>{row.personId}</td>
                  <td>{row.emailId}</td>
                  <td>{statusBadge(row.status)}</td>
                  <td>
                    <ActionMenu
                      row={row}
                      onView={handleView}
                      onEdit={handleEdit}
                      onSendEmail={handleSendEmail}
                      onDelete={handleDelete}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="table-footer">
        <span>Showing {filtered.length} of {allRows.length} entries</span>
      </div>

      <div style={{ marginTop: '16px' }}>
        <button onClick={sendEmails} disabled={sending} className="btn-primary" style={{ opacity: sending ? 0.6 : 1 }}>
          {sending ? 'Sending...' : 'Send Onboarding Document Request'}
        </button>
      </div>

      {/* View Details Modal */}
      {viewRow && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setViewRow(null)}>
          <div className="modal-box">
            <div className="modal-title">👁️ View Details</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
              {[
                { label: 'Location',  value: viewRow.location },
                { label: 'Person ID', value: viewRow.personId },
                { label: 'Email',     value: viewRow.emailId  },
                { label: 'Status',    value: viewRow.status   },
              ].map(item => (
                <div key={item.label} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '10px 14px', background: '#f9f9f9',
                  borderRadius: 6, border: '1px solid #f0f0f0'
                }}>
                  <span style={{ fontWeight: 600, color: '#555', fontSize: 13 }}>{item.label}</span>
                  <span style={{ color: '#1a1a2e', fontSize: 13 }}>{item.value}</span>
                </div>
              ))}
            </div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setViewRow(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editRow && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setEditRow(null)}>
          <div className="modal-box">
            <div className="modal-title">✏️ Edit Employee</div>
            <div className="form-grid">
              <div className="form-group">
                <label>Location *</label>
                <input value={editForm.location} onChange={e => setEditForm({...editForm, location: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Person ID *</label>
                <input value={editForm.personId} onChange={e => setEditForm({...editForm, personId: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" value={editForm.emailId} onChange={e => setEditForm({...editForm, emailId: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={editForm.status} onChange={e => setEditForm({...editForm, status: e.target.value})}>
                  <option>Initiated</option>
                  <option>Onboarded</option>
                </select>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setEditRow(null)}>Cancel</button>
              <button className="btn-primary" onClick={saveEdit}>Update</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════
   PAGE WRAPPER
══════════════════════════════════ */
function OnboardingPage() {
  const [open1, setOpen1]           = useState(true);
  const [open2, setOpen2]           = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [newRecord, setNewRecord]   = useState(null);

  const handleSaved = (record) => {
    setNewRecord(record);                        // pass new record to Section 2
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div>
      <div className="accordion-section">
        <div className="accordion-header" onClick={() => setOpen1(!open1)}>
          <span className="accordion-title">New Onboarding List</span>
          <span className={`accordion-chevron ${open1 ? 'open' : ''}`}>⌃</span>
        </div>
        {open1 && (
          <div className="accordion-body">
            <NewOnboardingList onSaved={handleSaved} />
          </div>
        )}
      </div>

      <div className="accordion-section">
        <div className="accordion-header" onClick={() => setOpen2(!open2)}>
          <span className="accordion-title">Documentation Status</span>
          <span className={`accordion-chevron ${open2 ? 'open' : ''}`}>⌃</span>
        </div>
        {open2 && (
          <div className="accordion-body">
            <DocumentationStatus refreshTrigger={refreshTrigger} newRecord={newRecord} />
          </div>
        )}
      </div>
    </div>
  );
}

export default OnboardingPage;