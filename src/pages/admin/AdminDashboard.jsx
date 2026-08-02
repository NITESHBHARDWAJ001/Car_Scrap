import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiLogOut, FiRefreshCw, FiPhone, FiMail, FiMapPin, FiSearch, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { fetchLeads, updateLeadStatus } from '../../api/client';
import logoMark from '../../assets/images/logo.svg';

const STATUS_STYLES = {
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Seen: 'bg-sky-50 text-sky-700 border-sky-200',
  Approved: 'bg-brand-green/10 text-brand-green border-brand-green/20',
  Rejected: 'bg-red-50 text-red-600 border-red-200',
};

const FILTERS = ['All', 'Pending', 'Seen', 'Approved', 'Rejected'];
const PAGE_SIZE_OPTIONS = [10, 25, 50];

export default function AdminDashboard() {
  const { token, username, logout } = useAuth();
  const navigate = useNavigate();

  const [leads, setLeads] = useState([]);
  const [statuses, setStatuses] = useState(['Pending', 'Seen', 'Approved', 'Rejected']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [makeFilter, setMakeFilter] = useState('All');
  const [cityFilter, setCityFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  const handleAuthError = useCallback(
    (err) => {
      if (err?.response?.status === 401) {
        logout();
        navigate('/admin/login', { replace: true });
        return true;
      }
      return false;
    },
    [logout, navigate],
  );

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchLeads(token);
      setLeads(data.leads || []);
      if (data.statuses?.length) setStatuses(data.statuses);
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to load leads. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }, [token, handleAuthError]);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const onStatusChange = async (id, status) => {
    setUpdatingId(id);
    try {
      const data = await updateLeadStatus(token, id, status);
      setLeads((prev) => prev.map((lead) => (lead.id === id ? data.lead : lead)));
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to update status.');
      }
    } finally {
      setUpdatingId('');
    }
  };

  const counts = useMemo(() => {
    const base = { All: leads.length };
    statuses.forEach((status) => {
      base[status] = leads.filter((lead) => lead.status === status).length;
    });
    return base;
  }, [leads, statuses]);

  const makeOptions = useMemo(() => {
    const values = new Set(leads.map((lead) => lead.vehicleMake).filter(Boolean));
    return Array.from(values).sort((a, b) => a.localeCompare(b));
  }, [leads]);

  const cityOptions = useMemo(() => {
    const values = new Set(leads.map((lead) => lead.city).filter(Boolean));
    return Array.from(values).sort((a, b) => a.localeCompare(b));
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const term = search.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesFilter = activeFilter === 'All' || lead.status === activeFilter;
      if (!matchesFilter) return false;
      if (makeFilter !== 'All' && lead.vehicleMake !== makeFilter) return false;
      if (cityFilter !== 'All' && lead.city !== cityFilter) return false;
      if (!term) return true;
      return (
        lead.fullName?.toLowerCase().includes(term) ||
        lead.phone?.toLowerCase().includes(term) ||
        lead.email?.toLowerCase().includes(term) ||
        lead.city?.toLowerCase().includes(term)
      );
    });
  }, [leads, activeFilter, makeFilter, cityFilter, search]);

  // Reset to page 1 whenever the visible set of leads changes shape.
  useEffect(() => {
    setPage(1);
  }, [activeFilter, makeFilter, cityFilter, search, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedLeads = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredLeads.slice(start, start + pageSize);
  }, [filteredLeads, currentPage, pageSize]);

  const rangeStart = filteredLeads.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, filteredLeads.length);

  const onLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-soft ring-1 ring-slate-200">
              <img src={logoMark} alt="MapleCash4Cars" className="h-8 w-8" />
            </div>
            <div>
              <p className="font-display text-base font-bold tracking-tight text-slate-950">Admin Dashboard</p>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-blue">MapleCash4Cars</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-500 sm:inline">Signed in as <b className="text-slate-800">{username}</b></span>
            <button
              type="button"
              onClick={loadLeads}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <FiRefreshCw className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <FiLogOut />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setActiveFilter(status)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                activeFilter === status
                  ? 'border-brand-blue bg-brand-blue text-white shadow-premium'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-brand-blue/40 hover:text-brand-blue'
              }`}
            >
              {status}
              <span className="ml-1.5 text-xs opacity-80">({counts[status] ?? 0})</span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 shadow-sm lg:w-64">
            <FiSearch className="shrink-0 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, email, city"
              className="w-full border-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>

          <FilterSelect label="Make" value={makeFilter} onChange={setMakeFilter} options={makeOptions} />
          <FilterSelect label="City" value={cityFilter} onChange={setCityFilter} options={cityOptions} />

          <label className="flex items-center justify-between gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm sm:justify-start">
            <span className="whitespace-nowrap text-xs uppercase tracking-wide text-slate-400">Per page</span>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="border-none bg-transparent text-sm font-semibold text-slate-900 outline-none"
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>

          {makeFilter !== 'All' || cityFilter !== 'All' ? (
            <button
              type="button"
              onClick={() => {
                setMakeFilter('All');
                setCityFilter('All');
              }}
              className="text-sm font-semibold text-brand-blue underline-offset-2 hover:underline"
            >
              Clear make/city filters
            </button>
          ) : null}
        </div>

        {error ? (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {error}
          </div>
        ) : null}

        <div className="mt-6">
          {loading ? (
            <div className="rounded-[1.6rem] border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 shadow-sm">
              Loading leads...
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="rounded-[1.6rem] border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 shadow-sm">
              No leads found for this view.
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-sm lg:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-5 py-3">Submitted</th>
                      <th className="px-5 py-3">Customer</th>
                      <th className="px-5 py-3">Vehicle</th>
                      <th className="px-5 py-3">Message</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3">Update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paginatedLeads.map((lead) => (
                      <tr key={lead.id} className="align-top transition hover:bg-slate-50/70">
                        <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                          {formatDate(lead.timestamp)}
                        </td>
                        <td className="px-5 py-4">
                          <p className="font-semibold text-slate-900">{lead.fullName}</p>
                          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500"><FiPhone /> {lead.phone}</p>
                          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500"><FiMail /> {lead.email}</p>
                          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500"><FiMapPin /> {lead.city}</p>
                        </td>
                        <td className="px-5 py-4 text-slate-700">
                          <p className="font-medium">{lead.vehicleYear} {lead.vehicleMake} {lead.vehicleModel}</p>
                          <p className="mt-1 text-xs capitalize text-slate-500">{lead.vehicleCondition?.replace('-', ' ')}</p>
                          <p className="mt-1 text-xs text-slate-500">Prefers: {lead.preferredContactMethod}</p>
                        </td>
                        <td className="max-w-xs px-5 py-4 text-xs text-slate-600">{lead.message}</td>
                        <td className="px-5 py-4">
                          <StatusBadge status={lead.status} />
                        </td>
                        <td className="px-5 py-4">
                          <StatusSelect
                            value={lead.status}
                            statuses={statuses}
                            disabled={updatingId === lead.id}
                            onChange={(status) => onStatusChange(lead.id, status)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile / tablet cards */}
              <div className="grid gap-4 lg:hidden">
                {paginatedLeads.map((lead) => (
                  <div key={lead.id} className="rounded-[1.6rem] border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-900">{lead.fullName}</p>
                        <p className="text-xs text-slate-500">{formatDate(lead.timestamp)}</p>
                      </div>
                      <StatusBadge status={lead.status} />
                    </div>

                    <div className="mt-3 space-y-1.5 text-sm text-slate-600">
                      <p className="flex items-center gap-2"><FiPhone className="text-slate-400" /> {lead.phone}</p>
                      <p className="flex items-center gap-2"><FiMail className="text-slate-400" /> {lead.email}</p>
                      <p className="flex items-center gap-2"><FiMapPin className="text-slate-400" /> {lead.city}</p>
                    </div>

                    <div className="mt-3 rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">
                      <p className="font-medium">{lead.vehicleYear} {lead.vehicleMake} {lead.vehicleModel}</p>
                      <p className="mt-1 text-xs capitalize text-slate-500">{lead.vehicleCondition?.replace('-', ' ')} &middot; Prefers {lead.preferredContactMethod}</p>
                      {lead.message ? <p className="mt-2 text-xs text-slate-600">{lead.message}</p> : null}
                    </div>

                    <div className="mt-4">
                      <StatusSelect
                        value={lead.status}
                        statuses={statuses}
                        disabled={updatingId === lead.id}
                        onChange={(status) => onStatusChange(lead.id, status)}
                        fullWidth
                      />
                    </div>
                  </div>
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                rangeStart={rangeStart}
                rangeEnd={rangeEnd}
                total={filteredLeads.length}
                onChange={setPage}
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
}

function Pagination({ currentPage, totalPages, rangeStart, rangeEnd, total, onChange }) {
  if (total === 0) return null;

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-[1.4rem] border border-slate-200 bg-white px-4 py-3.5 shadow-sm sm:flex-row">
      <p className="text-xs font-medium text-slate-500 sm:text-sm">
        Showing <b className="text-slate-800">{rangeStart}-{rangeEnd}</b> of <b className="text-slate-800">{total}</b> leads
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-brand-blue/40 hover:text-brand-blue disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiChevronLeft />
        </button>

        <span className="px-2 text-sm font-semibold text-slate-700 sm:hidden">
          Page {currentPage} of {totalPages}
        </span>

        <div className="hidden items-center gap-1.5 sm:flex">
          {pageNumbers.map((entry, index) =>
            entry === '...' ? (
              <span key={`ellipsis-${index}`} className="px-1.5 text-sm text-slate-400">
                &hellip;
              </span>
            ) : (
              <button
                key={entry}
                type="button"
                onClick={() => onChange(entry)}
                className={`inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2 text-sm font-semibold transition ${
                  entry === currentPage
                    ? 'bg-brand-blue text-white shadow-premium'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {entry}
              </button>
            ),
          )}
        </div>

        <button
          type="button"
          onClick={() => onChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-brand-blue/40 hover:text-brand-blue disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="flex items-center justify-between gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm sm:justify-start">
      <span className="whitespace-nowrap text-xs uppercase tracking-wide text-slate-400">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={options.length === 0}
        className="max-w-[10rem] truncate border-none bg-transparent text-sm font-semibold text-slate-900 outline-none disabled:opacity-40"
      >
        <option value="All">All</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function getPageNumbers(current, total) {
  const delta = 1;
  const pages = [];

  for (let i = 1; i <= total; i += 1) {
    if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return pages;
}

function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || 'bg-slate-50 text-slate-600 border-slate-200';
  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${style}`}>{status}</span>
  );
}

function StatusSelect({ value, statuses, disabled, onChange, fullWidth }) {
  return (
    <select
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className={`rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 disabled:opacity-50 ${
        fullWidth ? 'w-full' : ''
      }`}
    >
      {statuses.map((status) => (
        <option key={status} value={status}>
          Mark as {status}
        </option>
      ))}
    </select>
  );
}

function formatDate(value) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}
