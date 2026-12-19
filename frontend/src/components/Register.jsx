import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../lib/api.js';
import { useAuth } from '../lib/useAuth.js';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  acceptedTerms: false
};

export default function Register() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [formMessage, setFormMessage] = useState('');
  const [sending, setSending] = useState(false);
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

    if (formData.password !== formData.confirmPassword) {
      setFormMessage('The passwords do not match.');
      return;
    }

    setSending(true);
    setFormMessage('');
    try {
      const data = await apiRequest('/auth/register', { json: formData });
      setUser(data.user); // the server also signed the new user in (secure cookie)
      closeModal();
    } catch (err) {
      setFormMessage(err.message);
    } finally {
      setSending(false);
    }
  };

  const inputClassName =
    'block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20';
  const labelClassName = 'mb-2 block text-sm font-medium text-slate-900';

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="w-full cursor-pointer rounded-lg bg-blue-400 px-4 py-2 font-sans text-sm font-semibold text-slate-950 transition-colors hover:bg-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:w-auto"
      >
        Register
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
            aria-labelledby="register-modal-title"
            className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close inquiry form"
              className="absolute right-4 top-4 rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <X className="h-5 w-5" />
            </button>

            <h2
              id="register-modal-title"
              className="mb-1 pr-10 text-2xl font-bold text-slate-900"
            >
              Create an account
            </h2>
            <p className="mb-7 text-sm text-slate-600">
              Enter your details to register with Skilled Global.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
              <div>
                <label htmlFor="register-name" className={labelClassName}>
                  Full name
                </label>
                <input
                  type="text"
                  name="name"
                  id="register-name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputClassName}
                  required
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="register-email" className={labelClassName}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="register-email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClassName}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="register-phone" className={labelClassName}>
                    Mobile number <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="register-phone"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your mobile number"
                    className={inputClassName}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="register-password" className={labelClassName}>
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    id="register-password"
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    className={inputClassName}
                    minLength={8}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="register-confirm-password" className={labelClassName}>
                    Confirm password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    id="register-confirm-password"
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className={inputClassName}
                    minLength={8}
                    required
                  />
                </div>
              </div>

              <label
                htmlFor="register-terms"
                className="flex items-start gap-3 text-sm leading-relaxed text-slate-600"
              >
                <input
                  type="checkbox"
                  name="acceptedTerms"
                  id="register-terms"
                  checked={formData.acceptedTerms}
                  onChange={handleChange}
                  className="mt-1 h-4 w-4 rounded border-slate-300 accent-blue-700"
                  required
                />
                <span>
                  I accept the{' '}
                  <Link
                    to="/terms-and-conditions"
                    onClick={closeModal}
                    className="font-medium text-blue-700 hover:underline"
                  >
                    Terms and Conditions
                  </Link>
                  .
                </span>
              </label>

              {formMessage && (
                <p id="register-form-message" role="status" className="text-sm text-slate-600">
                  {formMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full rounded-lg bg-blue-400 px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? 'Creating account...' : 'Create an account'}
              </button>
            </form>
          </section>
        </div>,
        document.body
      )}
    </>
  );
}
