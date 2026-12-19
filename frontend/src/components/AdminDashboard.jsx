import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Download, FileSpreadsheet, Search } from 'lucide-react';
import { apiDownload, apiRequest } from '../lib/api.js';
import { useAuth } from '../lib/useAuth.js';

const STATUSES = ['new', 'reviewed', 'contacted', 'closed'];

// What each tab shows in the table. Everything else is visible when a row is expanded.
const TABS = {
  talent: {
    label: 'Skilled Talent',
    columns: [
      ['fullName', 'Name'],
      ['email', 'Email'],
      ['professionalTitle', 'Title'],
      ['country', 'Country'],
      ['experience', 'Experience']
    ]
  },
  contact: {
    label: 'Contact',
    columns: [
      ['fullName', 'Name'],
      ['email', 'Email'],
      ['helpOption', 'Needs help with'],
      ['country', 'Country']
    ]
  },
  partners: {
    label: 'Partners',
    columns: [
      ['companyName', 'Company'],
      ['contactName', 'Contact'],
      ['email', 'Email'],
      ['partnershipType', 'Type']
    ]
  },
  ventures: {
    label: 'Ventures',
    columns: [
      ['fullName', 'Name'],
      ['email', 'Email'],
      ['ideaName', 'Idea'],
      ['ideaStage', 'Stage']
    ]
  }
};

const HIDDEN_DETAIL_KEYS = new Set(['_id', '__v', 'resume', 'status', 'updatedAt']);

const humanize = (key) => key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());
const formatDate = (value) => (value ? new Date(value).toLocaleString() : '');
const formatValue = (value) => (Array.isArray(value) ? value.join(', ') : typeof value === 'boolean' ? (value ? 'Yes' : 'No') : String(value));

const buttonClass =
  'inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-400 px-3 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60';

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();

  const [type, setType] = useState('talent');
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');
  const [reload, setReload] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState('');
  const [result, setResult] = useState({ key: '', data: [], pages: 1, total: 0, error: '' });
  const [stats, setStats] = useState(null);

  const isAdmin = user?.role === 'admin';
  const key = `${type}|${page}|${status}|${query}|${reload}`;
  const loading = result.key !== key;

  // Load the list for the current tab / page / filter.
  useEffect(() => {
    if (!isAdmin) return undefined;
    let cancelled = false;

    const params = new URLSearchParams({ page: String(page), limit: '20' });
    if (status) params.set('status', status);
    if (query) params.set('q', query);

    apiRequest(`/admin/${type}?${params}`, { method: 'GET' })
      .then((response) => {
        if (!cancelled) setResult({ key, data: response.data, pages: response.pages, total: response.total, error: '' });
      })
      .catch((error) => {
        if (!cancelled) setResult({ key, data: [], pages: 1, total: 0, error: error.message });
      });

    return () => {
      cancelled = true;
    };
  }, [isAdmin, key, type, page, status, query]);

  // Counts shown on the tabs.
  useEffect(() => {
    if (!isAdmin) return;
    apiRequest('/admin/stats', { method: 'GET' })
      .then((response) => setStats(response.stats))
      .catch(() => setStats(null));
  }, [isAdmin, reload]);

  const tab = TABS[type];
  const rows = useMemo(() => result.data, [result.data]);

  const switchTab = (next) => {
    setType(next);
    setPage(1);
    setStatus('');
    setSearchInput('');
    setQuery('');
    setExpanded(null);
    setNotice('');
  };

  const runSearch = (event) => {
    event.preventDefault();
    setPage(1);
    setQuery(searchInput.trim());
  };

  const downloadCv = async (row) => {
    setNotice('');
    setBusy(`cv-${row._id}`);
    try {
      await apiDownload(`/admin/talent/${row._id}/resume`, row.resume?.filename || `${row.fullName || 'cv'}.pdf`);
    } catch (error) {
      setNotice(`CV download failed: ${error.message}`);
    } finally {
      setBusy('');
    }
  };

  const exportExcel = async () => {
    setNotice('');
    setBusy('export');
    try {
      await apiDownload(`/admin/${type}/export`, `skilled-global-${type}.csv`);
    } catch (error) {
      setNotice(`Export failed: ${error.message}`);
    } finally {
      setBusy('');
    }
  };

  const changeStatus = async (row, nextStatus) => {
    setNotice('');
    try {
      await apiRequest(`/admin/${type}/${row._id}`, { method: 'PATCH', json: { status: nextStatus } });
      setReload((n) => n + 1);
    } catch (error) {
      setNotice(`Could not update status: ${error.message}`);
    }
  };

  if (authLoading) {
    return <p className="px-6 py-24 text-center text-slate-700">Loading…</p>;
  }

  if (!isAdmin) {
    return (
      <section className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Admin area</h1>
        <p className="mt-3 text-slate-700">
          {user ? 'Your account does not have admin access.' : 'Please sign in with your admin account (top right) to view applications.'}
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin dashboard</h1>
          <p className="text-sm text-slate-600">Review submissions, download CVs and export to Excel.</p>
        </div>
        <button type="button" onClick={exportExcel} disabled={busy === 'export'} className={buttonClass}>
          <FileSpreadsheet size={16} aria-hidden="true" />
          {busy === 'export' ? 'Preparing…' : `Export ${tab.label} to Excel`}
        </button>
      </header>

      <div className="mb-4 flex flex-wrap gap-2" role="tablist">
        {Object.entries(TABS).map(([id, item]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={type === id}
            onClick={() => switchTab(id)}
            className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
              type === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
            }`}
          >
            {item.label}
            {stats?.[id] ? ` (${stats[id].total}${stats[id].new ? `, ${stats[id].new} new` : ''})` : ''}
          </button>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <form onSubmit={runSearch} className="flex items-center gap-2">
          <input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search name, email…"
            aria-label="Search"
            className="w-60 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          />
          <button type="submit" className={buttonClass}>
            <Search size={16} aria-hidden="true" /> Search
          </button>
        </form>
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
          aria-label="Filter by status"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
        >
          <option value="">All statuses</option>
          {STATUSES.map((item) => (
            <option key={item} value={item}>
              {humanize(item)}
            </option>
          ))}
        </select>
        <span className="text-sm text-slate-600">{loading ? 'Loading…' : `${result.total} record(s)`}</span>
      </div>

      {(notice || result.error) && (
        <p role="alert" className="mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {notice || result.error}
        </p>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-300 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="w-10 px-3 py-3" aria-label="Details" />
              {tab.columns.map(([field, label]) => (
                <th key={field} className="px-3 py-3 font-semibold">
                  {label}
                </th>
              ))}
              <th className="px-3 py-3 font-semibold">Submitted</th>
              <th className="px-3 py-3 font-semibold">Status</th>
              {type === 'talent' && <th className="px-3 py-3 font-semibold">CV</th>}
            </tr>
          </thead>
          <tbody>
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={tab.columns.length + 3 + (type === 'talent' ? 1 : 0)} className="px-3 py-10 text-center text-slate-600">
                  No records found.
                </td>
              </tr>
            )}
            {rows.map((row) => {
              const isOpen = expanded === row._id;
              return [
                <tr key={row._id} className="border-t border-slate-200 align-top">
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : row._id)}
                      aria-expanded={isOpen}
                      aria-label={isOpen ? 'Hide details' : 'Show details'}
                      className="cursor-pointer text-slate-700 hover:text-slate-950"
                    >
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                  </td>
                  {tab.columns.map(([field]) => (
                    <td key={field} className="px-3 py-3 text-slate-900">
                      {row[field] ? formatValue(row[field]) : '—'}
                    </td>
                  ))}
                  <td className="whitespace-nowrap px-3 py-3 text-slate-700">{formatDate(row.createdAt)}</td>
                  <td className="px-3 py-3">
                    <select
                      value={row.status}
                      onChange={(event) => changeStatus(row, event.target.value)}
                      aria-label={`Status for ${row.fullName || row.companyName || 'record'}`}
                      className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900"
                    >
                      {STATUSES.map((item) => (
                        <option key={item} value={item}>
                          {humanize(item)}
                        </option>
                      ))}
                    </select>
                  </td>
                  {type === 'talent' && (
                    <td className="px-3 py-3">
                      <button type="button" onClick={() => downloadCv(row)} disabled={busy === `cv-${row._id}`} className={buttonClass}>
                        <Download size={16} aria-hidden="true" />
                        {busy === `cv-${row._id}` ? 'Downloading…' : 'Download CV'}
                      </button>
                      {row.resume?.filename && <p className="mt-1 max-w-[12rem] truncate text-xs text-slate-600">{row.resume.filename}</p>}
                    </td>
                  )}
                </tr>,
                isOpen && (
                  <tr key={`${row._id}-details`} className="bg-slate-50">
                    <td />
                    <td colSpan={tab.columns.length + 2 + (type === 'talent' ? 1 : 0)} className="px-3 py-4">
                      <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                        {Object.entries(row)
                          .filter(([field, value]) => !HIDDEN_DETAIL_KEYS.has(field) && value !== '' && value !== null && value !== undefined)
                          .map(([field, value]) => (
                            <div key={field}>
                              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">{humanize(field)}</dt>
                              <dd className="whitespace-pre-wrap break-words text-slate-900">
                                {field === 'createdAt' ? formatDate(value) : formatValue(value)}
                              </dd>
                            </div>
                          ))}
                      </dl>
                    </td>
                  </tr>
                )
              ];
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button type="button" onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page <= 1} className={buttonClass}>
          Previous
        </button>
        <span className="text-sm text-slate-700">
          Page {page} of {result.pages || 1}
        </span>
        <button type="button" onClick={() => setPage((p) => p + 1)} disabled={page >= (result.pages || 1)} className={buttonClass}>
          Next
        </button>
      </div>
    </section>
  );
}
