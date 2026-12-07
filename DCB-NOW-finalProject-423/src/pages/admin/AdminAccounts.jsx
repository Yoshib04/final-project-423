import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import { AdminSubnav } from '../../components/AdminSubnav.jsx';

export function AdminAccounts() {
  const {
    currentUser,
    companies,
    pendingRequests,
    approveRequest,
    rejectRequest,
    createOrInviteCompany,
    toggleCompanyStatus,
  } = useWorkspace();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [inviteCompany, setInviteCompany] = useState(companies[0]?.companyName || 'Sample Studio');
  const [inviteEmail, setInviteEmail] = useState('');
  const [creatingNewCompany, setCreatingNewCompany] = useState(false);
  const [newCompanyName, setNewCompanyName] = useState('');
  const [inviteToast, setInviteToast] = useState(null);

  if (!currentUser) {
    return <Navigate to="/sign-in" replace />;
  }
  if (currentUser.role !== 'admin') {
    return <Navigate to="/admin" replace />;
  }

  const filteredCompanies = companies.filter((c) => {
    const matchesSearch =
      !search.trim() ||
      c.companyName.toLowerCase().includes(search.toLowerCase()) ||
      c.contactEmail.toLowerCase().includes(search.toLowerCase()) ||
      c.contactName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSendInvite = (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    const targetName = creatingNewCompany ? newCompanyName : inviteCompany;
    createOrInviteCompany(targetName, inviteEmail, creatingNewCompany);
    setInviteToast(`Invitation sent to ${inviteEmail.trim()}.`);
    setInviteEmail('');
    setNewCompanyName('');
    setCreatingNewCompany(false);
    setTimeout(() => setInviteToast(null), 3500);
  };

  return (
    <div className="pb-12">
      <AdminSubnav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-8">
        <header className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            Admin Hub / Accounts
          </p>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
            Account Management
          </h1>
          <p className="text-sm text-black/65 dark:text-white/65">
            Approve access thoughtfully. Each company has its own private collection and approved contacts.
          </p>
        </header>

        {/* Search & Filter Row */}
        <section className="space-y-2">
          <label htmlFor="search-accounts" className="block text-xs font-medium text-[#141414] dark:text-white">
            Search companies or contacts
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[240px]">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black/40 dark:text-white/40" />
              <input
                id="search-accounts"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search accounts"
                className="w-full rounded-xl bg-white dark:bg-[#141414] border border-black/15 dark:border-white/15 pl-9 pr-4 py-2.5 text-sm text-[#141414] dark:text-white placeholder:text-black/40 dark:placeholder:text-white/40 focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setCreatingNewCompany(true);
                document.getElementById('invite-panel')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em] hover:border-black dark:hover:border-white cursor-pointer whitespace-nowrap"
            >
              Create Company / Invite
            </button>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by account status"
              className="px-4 py-2.5 rounded-full bg-white dark:bg-[#141414] border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em] text-[#141414] dark:text-white cursor-pointer"
            >
              <option value="all">STATUS: ALL</option>
              <option value="active">STATUS: ACTIVE</option>
              <option value="deactivated">STATUS: DEACTIVATED</option>
            </select>
          </div>
        </section>

        {/* Company Accounts Table */}
        <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white">Company accounts</h2>
            <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[11px] tabular-nums text-black/65 dark:text-white/65">
              {filteredCompanies.length} {filteredCompanies.length === 1 ? 'active company' : 'companies'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 text-[10px] uppercase tracking-[0.18em] text-black/45 dark:text-white/45">
                  <th className="py-3 pr-4 font-medium">Company / Contact</th>
                  <th className="py-3 px-4 font-medium">Role</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 pl-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 dark:divide-white/10">
                {filteredCompanies.map((company) => (
                  <tr key={company.id} className="text-sm">
                    <td className="py-4 pr-4">
                      <p className="font-medium text-[#141414] dark:text-white">{company.companyName}</p>
                      <p className="text-xs text-black/55 dark:text-white/55">{company.contactEmail}</p>
                    </td>
                    <td className="py-4 px-4 text-xs text-black/75 dark:text-white/80 capitalize">
                      {company.role}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10px] capitalize text-black/75 dark:text-white/80">
                        {company.status}
                      </span>
                    </td>
                    <td className="py-4 pl-4">
                      <div className="flex flex-wrap justify-end gap-2">
                        <Link
                          to={`/admin/accounts/${company.id}`}
                          className="px-4 py-1.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.14em] hover:border-black dark:hover:border-white whitespace-nowrap"
                        >
                          Edit Details
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleCompanyStatus(company.id)}
                          className="px-4 py-1.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.14em] hover:border-black dark:hover:border-white cursor-pointer whitespace-nowrap"
                        >
                          {company.status === 'active' ? 'Deactivate' : 'Activate'}
                        </button>
                        <Link
                          to={`/admin/accounts/${company.id}#delete`}
                          className="px-4 py-1.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.14em] hover:border-red-500 hover:text-red-500 whitespace-nowrap"
                        >
                          Delete...
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pending Requests */}
        <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white">Pending requests</h2>
            <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[11px] tabular-nums text-black/65 dark:text-white/65">
              {pendingRequests.length} {pendingRequests.length === 1 ? 'request' : 'requests'}
            </span>
          </div>

          {pendingRequests.length === 0 ? (
            <p className="text-xs text-black/55 dark:text-white/55">
              No pending account requests at this time.
            </p>
          ) : (
            <div className="divide-y divide-black/10 dark:divide-white/10">
              {pendingRequests.map((req) => (
                <div
                  key={req.id}
                  className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <p className="text-sm font-medium text-[#141414] dark:text-white">
                      {req.companyName} / {req.existingCompanyId ? 'Additional contact access' : 'New company request'}
                    </p>
                    <p className="text-xs text-black/60 dark:text-white/60">
                      {req.contactName} · {req.contactEmail} · Submitted date: {req.submittedAt}
                    </p>
                    <p className="text-[11px] text-black/50 dark:text-white/50">
                      Business type: {req.businessType} · Needs: {req.serviceNeeds.join(', ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => rejectRequest(req.id)}
                      className="px-4 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em] hover:border-red-500 hover:text-red-500 cursor-pointer"
                    >
                      Reject Request
                    </button>
                    <button
                      type="button"
                      onClick={() => approveRequest(req.id)}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[10px] font-medium uppercase tracking-[0.15em] transition-colors cursor-pointer"
                    >
                      Approve &amp; Invite <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <p className="text-[11px] text-black/45 dark:text-white/45 pt-2 border-t border-black/10 dark:border-white/10">
            Approval sends an invitation to set a password. It never sends a password to the studio team.
          </p>
        </section>

        {/* Bottom 2-column row: Create/Invite + Account safety */}
        <section id="invite-panel" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSendInvite}
            className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-5"
          >
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white">
              Create or invite a company contact
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#141414] dark:text-white">
                  {creatingNewCompany ? 'New company name' : 'Company'}
                </label>
                {creatingNewCompany ? (
                  <input
                    type="text"
                    value={newCompanyName}
                    onChange={(e) => setNewCompanyName(e.target.value)}
                    placeholder="Enter new company name"
                    className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm"
                  />
                ) : (
                  <select
                    value={inviteCompany}
                    onChange={(e) => setInviteCompany(e.target.value)}
                    className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm"
                  >
                    {companies.map((c) => (
                      <option key={c.id} value={c.companyName}>
                        {c.companyName}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#141414] dark:text-white">
                  Contact email
                </label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm"
                />
              </div>
            </div>

            {inviteToast && (
              <p className="text-xs text-emerald-700 dark:text-emerald-400">{inviteToast}</p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                Send Invitation
              </button>
              <button
                type="button"
                onClick={() => setCreatingNewCompany((v) => !v)}
                className="px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em] hover:border-black dark:hover:border-white cursor-pointer"
              >
                {creatingNewCompany ? 'Select Existing Company' : 'Create New Company'}
              </button>
            </div>
          </form>

          <aside className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
              Account safety
            </p>
            <p className="text-xs text-black/65 dark:text-white/65 leading-relaxed">
              Deactivation removes account access without deleting company files.
            </p>
            <p className="text-xs text-black/65 dark:text-white/65 leading-relaxed">
              Deletion requires a separate confirmation in Account Details.
            </p>
            <Link
              to={`/admin/accounts/${companies[0]?.id || 'sample-studio'}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em] hover:border-black dark:hover:border-white transition-colors"
            >
              Open Account Details <ArrowRight size={13} />
            </Link>
          </aside>
        </section>
      </div>
    </div>
  );
}
