import { useState, useEffect, useCallback } from 'react';
import {
  Users, UserCheck, UserX, TrendingUp, RefreshCw,
  Search, ChevronLeft, ChevronRight, X, Download,
  Lock, Zap, Eye, SortAsc, SortDesc, BarChart2, Calendar
} from 'lucide-react';
import {
  Chart as ChartJS,
  ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement,
  PointElement, LineElement, Title, Filler
} from 'chart.js';
import { Doughnut, Bar, Line } from 'react-chartjs-2';
import { GOOGLE_APPS_SCRIPT_URL, ADMIN_PASSWORD } from '../constants/config';
import './Admin.css';

ChartJS.register(
  ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement,
  PointElement, LineElement, Title, Filler
);

const CHART_DEFAULTS = {
  plugins: { legend: { labels: { color: 'rgba(255,255,255,0.7)', font: { family: 'Poppins' } } } },
};

// ─── Mock Data (used if Google Sheets returns empty or fails) ────────────────
const MOCK_DATA = [
  { Timestamp: '2025-07-01', Name: 'Arjun Menon', Age: 17, Gender: 'Male', Phone: '9876543210', Email: 'arjun@example.com', School: 'Govt HSS Thrissur', Place: 'Thrissur' },
  { Timestamp: '2025-07-02', Name: 'Priya Nair', Age: 16, Gender: 'Female', Phone: '9876543211', Email: 'priya@example.com', School: 'Christ Nagar School', Place: 'Ernakulam' },
  { Timestamp: '2025-07-02', Name: 'Rahul Kumar', Age: 18, Gender: 'Male', Phone: '9876543212', Email: 'rahul@example.com', School: 'Sacred Heart College', Place: 'Thrissur' },
  { Timestamp: '2025-07-03', Name: 'Anjali Pillai', Age: 15, Gender: 'Female', Phone: '9876543213', Email: 'anjali@example.com', School: 'Kendriya Vidyalaya', Place: 'Palakkad' },
  { Timestamp: '2025-07-04', Name: 'Dev Krishnan', Age: 19, Gender: 'Male', Phone: '9876543214', Email: 'dev@example.com', School: 'NSS College', Place: 'Thrissur' },
  { Timestamp: '2025-07-05', Name: 'Meera Suresh', Age: 17, Gender: 'Female', Phone: '9876543215', Email: 'meera@example.com', School: 'Govt HSS Palakkad', Place: 'Palakkad' },
  { Timestamp: '2025-07-06', Name: 'Vishnu Raj', Age: 20, Gender: 'Male', Phone: '9876543216', Email: 'vishnu@example.com', School: 'St Thomas College', Place: 'Thrissur' },
  { Timestamp: '2025-07-07', Name: 'Kavya Mohan', Age: 16, Gender: 'Female', Phone: '9876543217', Email: 'kavya@example.com', School: 'Matha School', Place: 'Ernakulam' },
];

const PAGE_SIZE = 6;

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState('');

  const [search, setSearch] = useState('');
  const [filterGender, setFilterGender] = useState('All');
  const [sortField, setSortField] = useState('Timestamp');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const [selectedRow, setSelectedRow] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  // ── Auth ──
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect password. Please try again.');
    }
  };

  // ── Fetch Data ──
  const fetchData = useCallback(async () => {
    setLoading(true);
    setFetchError('');
    try {
      const res = await fetch(GOOGLE_APPS_SCRIPT_URL);
      const json = await res.json();
      if (Array.isArray(json) && json.length > 0) {
        setData(json);
      } else {
        setData(MOCK_DATA);
      }
    } catch {
      setData(MOCK_DATA);
      setFetchError('Using demo data — connect Google Sheets to see live registrations.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) fetchData();
  }, [authenticated, fetchData]);

  // ── Derived Stats ──
  const today = new Date().toISOString().split('T')[0];
  const stats = {
    total: data.length,
    today: data.filter(r => {
      const d = new Date(r.Timestamp);
      return d.toISOString().split('T')[0] === today;
    }).length,
    male: data.filter(r => r.Gender === 'Male').length,
    female: data.filter(r => r.Gender === 'Female').length,
  };

  // ── Filter/Sort/Search ──
  const filtered = data
    .filter(r => {
      const q = search.toLowerCase();
      return (
        (r.Name || '').toLowerCase().includes(q) ||
        (r.School || '').toLowerCase().includes(q) ||
        (r.Place || '').toLowerCase().includes(q)
      );
    })
    .filter(r => filterGender === 'All' || r.Gender === filterGender)
    .sort((a, b) => {
      const va = a[sortField] || '';
      const vb = b[sortField] || '';
      return sortDir === 'asc'
        ? String(va).localeCompare(String(vb))
        : String(vb).localeCompare(String(va));
    });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setPage(1);
  };

  // ── Export CSV ──
  const exportCSV = () => {
    const headers = ['Name', 'Age', 'Gender', 'Phone', 'Email', 'School', 'Place', 'Timestamp'];
    const rows = data.map(r => headers.map(h => `"${r[h] || ''}"`).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'teenspace_registrations.csv';
    a.click(); URL.revokeObjectURL(url);
  };

  // ── Chart Data ──
  const genderChart = {
    labels: ['Male', 'Female', 'Other'],
    datasets: [{
      data: [stats.male, stats.female, stats.total - stats.male - stats.female],
      backgroundColor: ['#6C63FF', '#EC4899', '#60A5FA'],
      borderWidth: 0,
    }],
  };

  const ageGroups = ['10-13', '14-16', '17-19', '20-25'];
  const ageCounts = ageGroups.map((g, i) => {
    const [min, max] = g.split('-').map(Number);
    return data.filter(r => {
      const age = Number(r.Age);
      return age >= min && age <= max;
    }).length;
  });

  const ageChart = {
    labels: ageGroups,
    datasets: [{
      label: 'Registrations',
      data: ageCounts,
      backgroundColor: 'rgba(108,99,255,0.6)',
      borderColor: '#6C63FF',
      borderWidth: 2,
      borderRadius: 8,
    }],
  };

  // Trend: last 7 days
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });

  const trendChart = {
    labels: last7.map(d => new Date(d).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })),
    datasets: [{
      label: 'Registrations',
      data: last7.map(day =>
        data.filter(r => {
          const rd = new Date(r.Timestamp).toISOString().split('T')[0];
          return rd === day;
        }).length
      ),
      borderColor: '#A855F7',
      backgroundColor: 'rgba(168,85,247,0.1)',
      borderWidth: 2,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#A855F7',
    }],
  };

  // School dist
  const schoolCounts = {};
  data.forEach(r => {
    const s = r.School || 'Unknown';
    schoolCounts[s] = (schoolCounts[s] || 0) + 1;
  });
  const topSchools = Object.entries(schoolCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const schoolChart = {
    labels: topSchools.map(([s]) => s.length > 20 ? s.slice(0, 18) + '…' : s),
    datasets: [{
      data: topSchools.map(([, c]) => c),
      backgroundColor: ['#6C63FF', '#A855F7', '#EC4899', '#60A5FA', '#34D399'],
      borderWidth: 0,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: 'rgba(255,255,255,0.7)', font: { family: 'Poppins', size: 12 } }
      },
    },
    scales: {
      x: { ticks: { color: 'rgba(255,255,255,0.5)' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { ticks: { color: 'rgba(255,255,255,0.5)' }, grid: { color: 'rgba(255,255,255,0.05)' } },
    },
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: 'rgba(255,255,255,0.7)', font: { family: 'Poppins', size: 12 } }
      },
    },
  };

  // ── Login Screen ──
  if (!authenticated) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <div className="admin-login-logo">
            <Lock size={32} />
          </div>
          <h1 className="admin-login-title">Admin Dashboard</h1>
          <p className="admin-login-sub">TeenSpace Thrissur District</p>

          <form onSubmit={handleLogin}>
            <div className="form-group" style={{ marginBottom: 20 }}>
              <label className="form-label" htmlFor="admin-pass">Password</label>
              <input
                id="admin-pass"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="form-input"
                autoFocus
              />
              {authError && (
                <span className="form-error" style={{ marginTop: 8 }}>
                  {authError}
                </span>
              )}
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              <Lock size={16} /> Access Dashboard
            </button>
          </form>

          <p style={{ marginTop: 20, color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center' }}>
            Default: admin123 — change in src/constants/config.js
          </p>
        </div>
      </div>
    );
  }

  // ── Dashboard ──
  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon"><Zap size={20} /></div>
          <div>
            <div className="sidebar-logo-name">TeenSpace</div>
            <div className="sidebar-logo-sub">Admin</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {[
            { id: 'dashboard', icon: <BarChart2 size={18} />, label: 'Dashboard' },
            { id: 'registrations', icon: <Users size={18} />, label: 'Registrations' },
            { id: 'charts', icon: <TrendingUp size={18} />, label: 'Analytics' },
          ].map(tab => (
            <button
              key={tab.id}
              className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-logout" onClick={() => setAuthenticated(false)}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Header */}
        <div className="admin-header">
          <div>
            <h1 className="admin-header-title">
              {activeTab === 'dashboard' ? 'Overview' : activeTab === 'registrations' ? 'Registrations' : 'Analytics'}
            </h1>
            <p className="admin-header-sub">
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="admin-header-actions">
            {fetchError && <span className="demo-badge">Demo Mode</span>}
            <button className="icon-btn" onClick={fetchData} disabled={loading} title="Refresh data">
              <RefreshCw size={18} className={loading ? 'spinning' : ''} />
            </button>
            <button className="btn-outline" onClick={exportCSV} style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
              <Download size={16} /> Export CSV
            </button>
          </div>
        </div>

        {/* ═══ DASHBOARD TAB ═══ */}
        {activeTab === 'dashboard' && (
          <div className="dashboard-content">
            {/* Stat Cards */}
            <div className="stats-grid">
              {[
                { label: 'Total Registrations', value: stats.total, icon: <Users size={24} />, color: '#6C63FF', bg: 'rgba(108,99,255,0.15)' },
                { label: "Today's Registrations", value: stats.today, icon: <Calendar size={24} />, color: '#60A5FA', bg: 'rgba(96,165,250,0.15)' },
                { label: 'Male', value: stats.male, icon: <UserCheck size={24} />, color: '#34D399', bg: 'rgba(52,211,153,0.15)' },
                { label: 'Female', value: stats.female, icon: <UserX size={24} />, color: '#EC4899', bg: 'rgba(236,72,153,0.15)' },
              ].map(stat => (
                <div key={stat.label} className="stat-card">
                  <div className="stat-icon" style={{ background: stat.bg, color: stat.color }}>
                    {stat.icon}
                  </div>
                  <div className="stat-info">
                    <div className="stat-value" style={{ color: stat.color }}>{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mini Charts */}
            <div className="mini-charts-grid">
              <div className="chart-card">
                <h3 className="chart-title">Gender Distribution</h3>
                <div className="chart-container">
                  <Doughnut data={genderChart} options={pieOptions} />
                </div>
              </div>
              <div className="chart-card">
                <h3 className="chart-title">Registration Trend (7 Days)</h3>
                <div className="chart-container">
                  <Line data={trendChart} options={chartOptions} />
                </div>
              </div>
            </div>

            {/* Recent Registrations */}
            <div className="chart-card">
              <h3 className="chart-title">Recent Registrations</h3>
              <div className="table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th><th>Age</th><th>Gender</th><th>School</th><th>Place</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.slice(0, 5).map((row, i) => (
                      <tr key={i}>
                        <td>{row.Name}</td>
                        <td>{row.Age}</td>
                        <td>
                          <span className={`gender-badge ${(row.Gender || '').toLowerCase()}`}>
                            {row.Gender}
                          </span>
                        </td>
                        <td>{row.School}</td>
                        <td>{row.Place}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ═══ REGISTRATIONS TAB ═══ */}
        {activeTab === 'registrations' && (
          <div className="registrations-content">
            {/* Filters */}
            <div className="table-filters">
              <div className="search-box">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search by name, school, place..."
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1); }}
                  className="search-input"
                />
              </div>
              <select
                value={filterGender}
                onChange={e => { setFilterGender(e.target.value); setPage(1); }}
                className="filter-select"
              >
                <option>All</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            {/* Table */}
            <div className="chart-card">
              <div className="table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      {['Name', 'Age', 'Gender', 'Phone', 'School', 'Place', 'Timestamp'].map(col => (
                        <th key={col} onClick={() => toggleSort(col)} className="sortable-th">
                          {col}
                          {sortField === col
                            ? sortDir === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />
                            : <SortAsc size={14} style={{ opacity: 0.3 }} />
                          }
                        </th>
                      ))}
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.length === 0 ? (
                      <tr><td colSpan={8} className="empty-row">No registrations found</td></tr>
                    ) : paginated.map((row, i) => (
                      <tr key={i}>
                        <td className="name-cell">{row.Name}</td>
                        <td>{row.Age}</td>
                        <td>
                          <span className={`gender-badge ${(row.Gender || '').toLowerCase()}`}>
                            {row.Gender}
                          </span>
                        </td>
                        <td>{row.Phone}</td>
                        <td>{row.School}</td>
                        <td>{row.Place}</td>
                        <td>{row.Timestamp ? new Date(row.Timestamp).toLocaleDateString('en-IN') : '—'}</td>
                        <td>
                          <button className="view-btn" onClick={() => setSelectedRow(row)}>
                            <Eye size={14} /> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="pagination">
                <span className="pagination-info">
                  Showing {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
                </span>
                <div className="pagination-controls">
                  <button
                    className="page-btn"
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                    .map((p, i, arr) => (
                      <>
                        {i > 0 && arr[i - 1] !== p - 1 && <span key={`gap-${p}`} className="page-gap">…</span>}
                        <button
                          key={p}
                          className={`page-btn ${p === page ? 'active' : ''}`}
                          onClick={() => setPage(p)}
                        >
                          {p}
                        </button>
                      </>
                    ))
                  }
                  <button
                    className="page-btn"
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══ ANALYTICS TAB ═══ */}
        {activeTab === 'charts' && (
          <div className="charts-content">
            <div className="charts-grid">
              <div className="chart-card">
                <h3 className="chart-title">Gender Distribution</h3>
                <div className="chart-container chart-lg">
                  <Doughnut data={genderChart} options={pieOptions} />
                </div>
              </div>
              <div className="chart-card">
                <h3 className="chart-title">Age Distribution</h3>
                <div className="chart-container chart-lg">
                  <Bar data={ageChart} options={chartOptions} />
                </div>
              </div>
              <div className="chart-card chart-full">
                <h3 className="chart-title">Registration Trend (Last 7 Days)</h3>
                <div className="chart-container chart-lg">
                  <Line data={trendChart} options={chartOptions} />
                </div>
              </div>
              <div className="chart-card chart-full">
                <h3 className="chart-title">Top Schools</h3>
                <div className="chart-container chart-lg">
                  <Doughnut data={schoolChart} options={pieOptions} />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Detail Modal */}
      {selectedRow && (
        <div className="modal-overlay" onClick={() => setSelectedRow(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Registration Details</h2>
              <button className="icon-btn" onClick={() => setSelectedRow(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              {Object.entries(selectedRow).map(([k, v]) => (
                <div key={k} className="modal-field">
                  <span className="modal-field-key">{k}</span>
                  <span className="modal-field-val">{String(v) || '—'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
