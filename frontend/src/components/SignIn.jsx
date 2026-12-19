import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { apiRequest } from '../lib/api.js';
import { useAuth } from '../lib/useAuth.js';

const initialFormData = {
  email: '',
  password: '',
  rememberMe: false
};

export default function SignIn() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [formMessage, setFormMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [recoveringPassword, setRecoveringPassword] = useState(false);
  const { setUser } = useAuth();

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isOpen]);

  const closeModal = () => {
    setIsOpen(false);
    setFormData(initialFormData);
    setFormMessage('');
    setRecoveringPassword(false);
  };

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value
    }));
    setFormMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setFormMessage('');
    try {
      const data = await apiRequest('/auth/login', { json: formData });
      setUser(data.user); // login cookie is set by the server
      closeModal();
    } catch (err) {
      setFormMessage(err.message);
    } finally {
      setSending(false);
    }
  };

  const handlePasswordRecovery = async (event) => {
    event.preventDefault();
    setSending(true);
    setFormMessage('');
    try {
      const data = await apiRequest('/auth/forgot-password', {
        json: { email: formData.email }
      });
      setFormMessage(data.message);
    } catch (err) {
      setFormMessage(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="cursor-pointer rounded-lg bg-blue-400 px-4 py-2 font-sans text-sm font-semibold text-slate-950 transition-colors hover:bg-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        Sign in
      </button>

      {isOpen && createPortal(
        <div
          className="fixed inset-0 z-[2147483647] flex min-h-[100dvh] items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="signin-modal-title"
            className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close sign-in form"
              className="absolute right-4 top-4 rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <X className="h-5 w-5" />
            </button>

            <h2
              id="signin-modal-title"
              className="mb-1 pr-10 text-2xl font-bold text-slate-900"
            >
              Sign in to Skilled Global
            </h2>
            <p className="mb-7 text-sm text-slate-600">
              {recoveringPassword
                ? 'Enter your email address and we will send you a password reset link.'
                : 'Enter your account details to continue.'}
            </p>

            <form onSubmit={recoveringPassword ? handlePasswordRecovery : handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="signin-email"
                  className="mb-2 block text-sm font-medium text-slate-900"
                >
                  Your email
                </label>
                <input
                  type="email"
                  name="email"
                  id="signin-email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@company.com"
                  className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  required
                />
              </div>

              {!recoveringPassword && <div>
                <label
                  htmlFor="signin-password"
                  className="mb-2 block text-sm font-medium text-slate-900"
                >
                  Your password
                </label>
                <input
                  type="password"
                  name="password"
                  id="signin-password"
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  required
                />
              </div>}

              {!recoveringPassword && <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="signin-remember"
                  className="flex items-center gap-2 text-sm font-medium text-slate-800"
                >
                  <input
                    type="checkbox"
                    name="rememberMe"
                    id="signin-remember"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-slate-300 text-indigo-900 focus:ring-2 focus:ring-blue-600"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setRecoveringPassword(true);
                    setFormMessage('');
                  }}
                  className="text-sm font-medium text-indigo-900 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  Forgot password?
                </button>
              </div>}

              {formMessage && (
                <p role="status" className="text-sm text-slate-600">
                  {formMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full rounded-lg bg-blue-400 px-4 py-3 font-sans text-sm font-semibold text-slate-950 transition-colors hover:bg-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending
                  ? recoveringPassword ? 'Sending link...' : 'Signing in...'
                  : recoveringPassword ? 'Send password reset link' : 'Sign in to your account'}
              </button>
            </form>

            {recoveringPassword ? (
              <button
                type="button"
                onClick={() => {
                  setRecoveringPassword(false);
                  setFormMessage('');
                }}
                className="mt-5 text-sm font-medium text-indigo-900 hover:underline"
              >
                Back to sign in
              </button>
            ) : (
              <p className="mt-5 text-sm text-slate-600">
                Not registered? Close this window and choose Register.
              </p>
            )}
          </section>
        </div>,
        document.body
      )}
    </>
  );
}
