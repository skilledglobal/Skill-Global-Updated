import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiRequest } from '../lib/api.js';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [complete, setComplete] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setMessage('');
    try {
      const data = await apiRequest('/auth/reset-password', {
        json: { token, password, confirmPassword }
      });
      setComplete(true);
      setMessage(data.message);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSending(false);
    }
  };

  const inputClass =
    'mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20';

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 px-4 py-16">
      <section className="w-full max-w-md rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-6 shadow-lg sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">Reset your password</h1>
        {complete ? (
          <>
            <p role="status" className="mt-4 text-sm text-green-800">{message}</p>
            <Link to="/" className="mt-6 inline-block font-semibold text-blue-700 hover:underline">
              Return to the website and sign in
            </Link>
          </>
        ) : !token ? (
          <>
            <p role="alert" className="mt-4 text-sm text-red-700">
              This password reset link is invalid or expired. Request a new one from the sign-in form.
            </p>
            <Link to="/" className="mt-6 inline-block font-semibold text-blue-700 hover:underline">
              Return to the website
            </Link>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <label className="block text-sm font-medium text-slate-900">
              New password
              <input
                type="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={inputClass}
                required
              />
              <span className="mt-1 block text-xs text-slate-500">
                Use 8–128 characters, including at least one letter and one number.
              </span>
            </label>
            <label className="block text-sm font-medium text-slate-900">
              Confirm new password
              <input
                type="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className={inputClass}
                required
              />
            </label>
            {message && <p role="alert" className="text-sm text-red-700">{message}</p>}
            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-lg bg-blue-400 px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-blue-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? 'Updating password...' : 'Update password'}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
