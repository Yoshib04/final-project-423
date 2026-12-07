import { useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { SHOWREEL_STILL_URL, useWorkspace } from '../context/WorkspaceContext.jsx';

export function SignIn() {
  const {
    currentUser,
    signInWithCredentials,
    registerAccount,
    signInWithGoogleProvider,
    sendPasswordReset,
    signInWithDemo,
  } = useWorkspace();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (currentUser) {
    return <Navigate to="/account" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setSubmitting(true);
    try {
      const res = await signInWithCredentials(email, password);
      if (!res.ok) {
        setError(res.error || 'Unable to sign in.');
        return;
      }
      if (res.warning) {
        setNotice(res.warning);
      }
      if (email.trim().toLowerCase() === 'admin@dcbnow.test') {
        navigate('/admin');
      } else {
        navigate('/account');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async () => {
    setError(null);
    setNotice(null);
    if (!email.trim() || password.trim().length < 6) {
      setError('Enter an email and a password with at least 6 characters to register.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await registerAccount(email, password);
      if (!res.ok) {
        setError(res.error || 'Unable to register account.');
        return;
      }
      navigate('/account');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    setError(null);
    if (!email.trim()) {
      setNotice('Enter your email address above, or contact the DCB NOW team for reset access.');
      return;
    }
    const res = await sendPasswordReset(email);
    if (res.ok) {
      setNotice(`Password reset email sent to ${email.trim()}.`);
    } else {
      setNotice(
        'Password reset links are issued by the DCB NOW team or via Firebase Email/Password authentication.'
      );
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setNotice(null);
    setSubmitting(true);
    try {
      const res = await signInWithGoogleProvider();
      if (!res.ok) {
        setError(res.error || 'Google sign-in failed.');
        return;
      }
      navigate('/account');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
              DCB NOW / Client Access
            </p>
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
              Your vision. Your content.
            </h1>
            <p className="text-sm text-black/65 dark:text-white/65 max-w-lg">
              A private place for your company&apos;s photography, video, websites, and brand assets.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#efeeea] dark:bg-neutral-900">
            <img
              src={SHOWREEL_STILL_URL}
              alt="Studio showreel still"
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>

          <div className="space-y-3">
            <p className="text-xs text-black/50 dark:text-white/50">
              DCB NOW Studio Reel
            </p>
            <p className="text-xs text-black/55 dark:text-white/55">
              Accounts are approved by the DCB NOW team. Your company&apos;s content is not visible to other clients.
            </p>
          </div>
        </div>

        {/* Right Column: Sign In Card */}
        <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45 mb-1">
              Welcome back
            </p>
            <h2 className="font-serif text-3xl text-[#141414] dark:text-white">
              Sign In
            </h2>
            <p className="text-xs text-black/60 dark:text-white/60 mt-1.5">
              Use the email associated with your approved company account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="signin-email" className="block text-xs font-medium text-[#141414] dark:text-white">
                Email address
              </label>
              <input
                id="signin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm text-[#141414] dark:text-white placeholder:text-black/40 dark:placeholder:text-white/35 focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="signin-password" className="block text-xs font-medium text-[#141414] dark:text-white">
                Password
              </label>
              <input
                id="signin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm text-[#141414] dark:text-white placeholder:text-black/40 dark:placeholder:text-white/35 focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-xs text-black/65 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
              >
                Forgot your password? &rarr;
              </button>
            </div>

            {notice && (
              <p className="text-xs text-black/65 dark:text-white/65 rounded-xl bg-[#f7f6f3] dark:bg-[#1b1b1b] border border-black/10 dark:border-white/10 p-3">
                {notice}
              </p>
            )}

            {error && (
              <p className="text-xs text-red-600 dark:text-red-400 rounded-xl bg-red-500/10 border border-red-500/20 p-3">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer disabled:opacity-50"
              >
                Sign In <ArrowRight size={13} />
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleRegister}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[11px] font-medium uppercase tracking-[0.15em] text-[#141414] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-50"
              >
                Register
              </button>
            </div>
          </form>

          <hr className="border-black/10 dark:border-white/10" />

          <div className="space-y-3">
            <p className="text-xs text-black/55 dark:text-white/55">Or continue with</p>
            <button
              type="button"
              disabled={submitting}
              onClick={handleGoogleSignIn}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-black/20 dark:border-white/20 text-[11px] font-medium uppercase tracking-[0.15em] text-[#141414] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-50"
            >
              <span>G · Sign In With Google</span>
            </button>
            <p className="text-[11px] text-black/45 dark:text-white/45">
              Google access connects with Firebase Authentication and your approved workspace.
            </p>
          </div>

          <hr className="border-black/10 dark:border-white/10" />

          {/* Quick Workspace Access Switcher */}
          <div className="rounded-2xl bg-[#f7f6f3] dark:bg-[#191919] border border-black/10 dark:border-white/10 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-medium text-[#141414] dark:text-white">
              <Lock size={12} />
              <span>Workspace preview access</span>
            </div>
            <p className="text-[11px] text-black/55 dark:text-white/55">
              Quick preview of the client portal or studio admin hub:
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  signInWithDemo('client');
                  navigate('/your-content');
                }}
                className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#141414] border border-black/15 dark:border-white/20 text-[10px] font-medium uppercase tracking-[0.14em] hover:border-black dark:hover:border-white transition-colors cursor-pointer"
              >
                Sample Studio
              </button>
              <button
                type="button"
                onClick={() => {
                  signInWithDemo('admin');
                  navigate('/admin');
                }}
                className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#141414] border border-black/15 dark:border-white/20 text-[10px] font-medium uppercase tracking-[0.14em] hover:border-black dark:hover:border-white transition-colors cursor-pointer"
              >
                Admin Hub
              </button>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <p className="text-xs text-black/60 dark:text-white/60">
              New to the client workspace?
            </p>
            <Link
              to="/request-account"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-black/20 dark:border-white/20 text-[11px] font-medium uppercase tracking-[0.15em] text-[#141414] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              Request an Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
