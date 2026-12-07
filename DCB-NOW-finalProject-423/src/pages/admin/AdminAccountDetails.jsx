import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import { AdminSubnav } from '../../components/AdminSubnav.jsx';

export function AdminAccountDetails() {
  const { companyId } = useParams();
  const {
    currentUser,
    companies,
    assets,
    pendingRequests,
    updateCompanyDetails,
    toggleCompanyStatus,
    deleteCompanyAccount,
    sendPasswordReset,
  } = useWorkspace();
  const navigate = useNavigate();

  const company = companies.find((c) => c.id === companyId) || companies[0];

  const [companyName, setCompanyName] = useState(company?.companyName || '');
  const [businessType, setBusinessType] = useState(company?.businessType || '');
  const [contactName, setContactName] = useState(company?.contactName || '');
  const [contactEmail, setContactEmail] = useState(company?.contactEmail || '');
  const [serviceNeedsText, setServiceNeedsText] = useState((company?.serviceNeeds || []).join(', '));
  const [internalNotes, setInternalNotes] = useState(company?.internalNotes || '');
  const [role, setRole] = useState(company?.role || 'client');
  const [status, setStatus] = useState(company?.status || 'active');
  const [saveNotice, setSaveNotice] = useState(null);
  const [securityNotice, setSecurityNotice] = useState(null);
  const [deleteConfirmName, setDeleteConfirmName] = useState('');

  if (!currentUser) {
    return <Navigate to="/sign-in" replace />;
  }
  if (currentUser.role !== 'admin') {
    return <Navigate to="/admin" replace />;
  }
  if (!company) {
    return <Navigate to="/admin/accounts" replace />;
  }

  const companyAssets = assets.filter((a) => a.companyId === company.id);
  const photoCount = companyAssets.filter((a) => a.kind === 'photo').length;
  const videoCount = companyAssets.filter((a) => a.kind === 'video').length;
  const websiteCount = companyAssets.filter((a) => a.kind === 'website').length;
  const brandCount = companyAssets.filter((a) => a.kind === 'brand').length;
  const releasedCount = companyAssets.filter(
    (a) => a.visibility === 'visible' && a.releaseStatus === 'released'
  ).length;
  const previewCount = companyAssets.filter(
    (a) => a.visibility === 'visible' && a.releaseStatus === 'preview'
  ).length;
  const hiddenCount = companyAssets.filter(
    (a) => a.visibility === 'hidden' || a.releaseStatus === 'not_released'
  ).length;

  const pendingForCompany = pendingRequests.filter(
    (r) =>
      r.existingCompanyId === company.id ||
      r.companyName.toLowerCase() === company.companyName.toLowerCase()
  ).length;

  const handleSave = (e) => {
    e.preventDefault();
    const parsedNeeds = serviceNeedsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    updateCompanyDetails(company.id, {
      companyName: companyName.trim() || company.companyName,
      businessType,
      contactName: contactName.trim(),
      contactEmail: contactEmail.trim(),
      serviceNeeds: parsedNeeds.length > 0 ? parsedNeeds : ['Photography'],
      internalNotes,
      role,
      status,
    });
    setSaveNotice('Company details saved.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmName.trim() !== company.companyName) return;
    deleteCompanyAccount(company.id);
    navigate('/admin/accounts');
  };

  const handleSendPasswordReset = async () => {
    if (currentUser.isFirebaseSession && company.contactEmail) {
      const res = await sendPasswordReset(company.contactEmail);
      if (res.ok) {
        setSecurityNotice(`Password reset email sent to ${company.contactEmail}.`);
        return;
      }
    }
    setSecurityNotice(`Password reset email queued for ${company.contactEmail}.`);
  };

  return (
    <div className="pb-12">
      <AdminSubnav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-8">
        <header className="space-y-3">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            <Link to="/admin/accounts" className="hover:text-black dark:hover:text-white transition-colors">
              Admin Hub / Accounts
            </Link>
            <span>/</span>
            <span>Account Details</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
            {company.companyName}
          </h1>
          <p className="text-sm text-black/65 dark:text-white/65">
            Company profile, access permissions, and account lifecycle controls.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Company Details Form */}
          <form
            onSubmit={handleSave}
            className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-5"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-2xl text-[#141414] dark:text-white">Company details</h2>
              <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10px] capitalize">
                {company.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#141414] dark:text-white">Company name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#141414] dark:text-white">Business type</label>
                <input
                  type="text"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#141414] dark:text-white">Contact name</label>
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#141414] dark:text-white">Contact email</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#141414] dark:text-white">Service needs</label>
              <input
                type="text"
                value={serviceNeedsText}
                onChange={(e) => setServiceNeedsText(e.target.value)}
                className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#141414] dark:text-white">Internal notes</label>
              <textarea
                rows={4}
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-3 text-sm"
              />
            </div>

            {saveNotice && (
              <p className="text-xs text-emerald-700 dark:text-emerald-400">{saveNotice}</p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                Save Changes
              </button>
              <Link
                to="/admin/accounts"
                className="px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em]"
              >
                Cancel
              </Link>
            </div>
          </form>

          {/* Right Sidebar: Role & Access + Account Security */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 space-y-4">
              <h2 className="font-serif text-2xl text-[#141414] dark:text-white">Role &amp; access</h2>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#141414] dark:text-white">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm"
                >
                  <option value="client">Client</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#141414] dark:text-white">Account status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm"
                >
                  <option value="active">Active</option>
                  <option value="deactivated">Deactivated</option>
                </select>
              </div>

              <p className="text-[11px] text-black/50 dark:text-white/50 leading-relaxed">
                Access scope: {company.companyName} only. Client contacts cannot enter the Admin Hub.
              </p>

              <button
                type="button"
                onClick={() => {
                  toggleCompanyStatus(company.id);
                  setStatus((prev) => (prev === 'active' ? 'deactivated' : 'active'));
                }}
                className="px-5 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em] hover:border-black dark:hover:border-white cursor-pointer"
              >
                {status === 'active' ? 'Deactivate Account' : 'Reactivate Account'}
              </button>
            </div>

            <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 space-y-4">
              <h2 className="font-serif text-2xl text-[#141414] dark:text-white">Account security</h2>
              <p className="text-xs text-black/55 dark:text-white/55">
                No passwords are displayed or stored in this view.
              </p>
              <div className="flex flex-col items-start gap-2.5">
                <button
                  type="button"
                  onClick={handleSendPasswordReset}
                  className="px-5 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em] hover:border-black dark:hover:border-white cursor-pointer"
                >
                  Send Password Reset
                </button>
                <button
                  type="button"
                  onClick={() => setSecurityNotice(`Account invitation resent to ${company.contactEmail}.`)}
                  className="px-5 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em] hover:border-black dark:hover:border-white cursor-pointer"
                >
                  Resend Invitation
                </button>
              </div>
              {securityNotice && (
                <p className="text-xs text-emerald-700 dark:text-emerald-400">{securityNotice}</p>
              )}
              <p className="text-[11px] text-black/45 dark:text-white/45 pt-1">
                Pending additional contact request: {pendingForCompany}
              </p>
            </div>
          </div>
        </div>

        {/* Content Summary Strip */}
        <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white tabular-nums">
              Content summary / {companyAssets.length} assets
            </h2>
            <Link
              to={`/admin/content/${company.id}`}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em] hover:border-black dark:hover:border-white"
            >
              Open Company Content <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-3 border-y border-black/10 dark:border-white/10 text-xs font-medium">
            <span className="tabular-nums">{photoCount} photos</span>
            <span className="tabular-nums">{videoCount} videos</span>
            <span className="tabular-nums">{websiteCount} website</span>
            <span className="tabular-nums">{brandCount} brand assets</span>
          </div>

          <p className="text-[11px] text-black/50 dark:text-white/50 tabular-nums">
            {releasedCount} released · {previewCount} watermarked previews · {hiddenCount} hidden · Company-wide preview watermark:{' '}
            {company.watermarkEnabled ? 'On' : 'Off'}
          </p>
        </section>

        {/* Delete Confirmation Card */}
        <section
          id="delete"
          className="rounded-3xl bg-white dark:bg-[#141414] border border-black/15 dark:border-white/15 p-6 md:p-8 space-y-4"
        >
          <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
            Confirmation required
          </p>
          <h2 className="font-serif text-2xl md:text-3xl text-[#141414] dark:text-white">
            Delete {company.companyName}&apos;s account?
          </h2>
          <p className="text-xs md:text-sm text-black/60 dark:text-white/60 leading-relaxed max-w-3xl">
            This permanently removes the company account and its access. Files are not deleted by this action; manage them separately in Account Content. This cannot be undone. Type the company name below to confirm.
          </p>

          <div className="space-y-2 max-w-xl">
            <label htmlFor="confirm-company-delete" className="block text-xs font-medium text-[#141414] dark:text-white">
              Confirm company name
            </label>
            <input
              id="confirm-company-delete"
              type="text"
              value={deleteConfirmName}
              onChange={(e) => setDeleteConfirmName(e.target.value)}
              placeholder={`Type ${company.companyName}`}
              className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/admin/accounts"
              className="px-5 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em]"
            >
              Cancel
            </Link>
            <button
              type="button"
              disabled={deleteConfirmName.trim() !== company.companyName}
              onClick={handleDeleteAccount}
              className="px-5 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em] disabled:opacity-40 hover:border-red-500 hover:text-red-500 cursor-pointer"
            >
              Delete Company Account
            </button>
          </div>
          <p className="text-[11px] text-black/45 dark:text-white/45">
            Enter the exact company name to enable deletion.
          </p>
        </section>
      </div>
    </div>
  );
}
