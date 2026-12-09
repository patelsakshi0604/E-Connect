import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, X, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(mode, { name, email, password, confirm }) {
  const errors = {};
  if (mode === 'signup' && name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (password.length < 8) errors.password = 'Password must be at least 8 characters.';
  if (mode === 'signup' && confirm !== password) errors.confirm = 'Passwords do not match.';
  return errors;
}

/** One modal for both logging in and signing up, as a mentee or a mentor. */
export function AuthModal() {
  const { modal, closeAuth, openAuth, logIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [done, setDone] = useState(null);
  const firstField = useRef(null);
  const { open, mode, role } = modal;

  useEffect(() => {
    if (!open) return undefined;
    setForm({ name: '', email: '', password: '', confirm: '' });
    setErrors({});
    setFormError('');
    setDone(null);
    setTimeout(() => firstField.current?.focus(), 50);
    const onKey = (e) => e.key === 'Escape' && closeAuth();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, mode, closeAuth]);

  if (!open) return null;

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  const accent = role === 'mentor' ? 'indigo' : 'emerald';

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(mode, form);
    setErrors(found);
    setFormError('');
    if (Object.keys(found).length) return;
    try {
      const account =
        mode === 'signup'
          ? signUp({ name: form.name.trim(), email: form.email, role })
          : logIn({ email: form.email, role });
      setDone(account);
    } catch (err) {
      setFormError(err.message);
    }
  };

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-lg border bg-gray-50 focus:outline-none focus:ring-2 ${
      errors[field] ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:ring-indigo-200 focus:border-indigo-500'
    }`;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && closeAuth()}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="auth-title"
        className="bg-white rounded-2xl p-8 max-w-md w-full relative shadow-xl max-h-[95vh] overflow-y-auto">
        <button onClick={closeAuth} aria-label="Close" className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">
          <X className="h-6 w-6" />
        </button>

        {done ? (
          <div className="text-center py-6">
            <CheckCircle2 className="h-14 w-14 text-emerald-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {mode === 'signup' ? `Welcome to E-Connect, ${done.name.split(' ')[0]}!` : `Welcome back, ${done.name.split(' ')[0]}!`}
            </h2>
            <p className="text-gray-600 mb-6">You're logged in as a {done.role}.</p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => { closeAuth(); navigate('/profile'); }}
                className="px-5 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700">Go to my profile</button>
              <button onClick={() => { closeAuth(); navigate('/mentors'); }}
                className="px-5 py-2 rounded-full border border-gray-300 hover:bg-gray-50">Find mentors</button>
            </div>
          </div>
        ) : (
          <>
            <h2 id="auth-title" className="text-2xl font-bold text-blue-900 mb-6">
              {mode === 'signup' ? 'Create your account' : 'Log in'}
            </h2>

            <div className="flex border-b mb-6" role="tablist" aria-label="Account type">
              {['mentee', 'mentor'].map((r) => (
                <button key={r} type="button" role="tab" aria-selected={role === r}
                  onClick={() => openAuth(mode, r)}
                  className={`flex-1 pb-2 text-center capitalize font-medium transition ${
                    role !== r
                      ? 'text-gray-500'
                      : r === 'mentor'
                        ? 'text-indigo-700 border-b-2 border-indigo-500'
                        : 'text-emerald-700 border-b-2 border-emerald-500'
                  }`}>
                  {r}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label htmlFor="auth-name" className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
                  <input id="auth-name" ref={firstField} value={form.name} onChange={set('name')}
                    autoComplete="name" className={inputClass('name')} placeholder="Jane Doe" />
                  {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
                </div>
              )}
              <div>
                <label htmlFor="auth-email" className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                <input id="auth-email" ref={mode === 'login' ? firstField : undefined} type="email" value={form.email}
                  onChange={set('email')} autoComplete="email" className={inputClass('email')} placeholder="example@gmail.com" />
                {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="auth-password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <input id="auth-password" type={showPassword ? 'text' : 'password'} value={form.password}
                    onChange={set('password')} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    className={`${inputClass('password')} pr-11`} placeholder="At least 8 characters" />
                  <button type="button" onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-sm text-red-600 mt-1">{errors.password}</p>}
              </div>
              {mode === 'signup' && (
                <div>
                  <label htmlFor="auth-confirm" className="block text-sm font-medium text-gray-700 mb-1">Confirm password</label>
                  <input id="auth-confirm" type={showPassword ? 'text' : 'password'} value={form.confirm}
                    onChange={set('confirm')} autoComplete="new-password" className={inputClass('confirm')} />
                  {errors.confirm && <p className="text-sm text-red-600 mt-1">{errors.confirm}</p>}
                </div>
              )}

              {formError && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">{formError}</p>}

              <button type="submit"
                className={`w-full py-3 rounded-lg font-medium text-white transition ${
                  accent === 'indigo' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-emerald-500 hover:bg-emerald-600'
                }`}>
                {mode === 'signup' ? `Sign up as a ${role}` : `Log in as a ${role}`}
              </button>
            </form>

            <p className="text-center text-sm text-gray-600 mt-6">
              {mode === 'signup' ? 'Already have an account? ' : "Don't have an account? "}
              <button type="button" onClick={() => openAuth(mode === 'signup' ? 'login' : 'signup', role)}
                className="text-indigo-700 font-medium hover:underline">
                {mode === 'signup' ? 'Log in' : 'Sign up'}
              </button>
            </p>
            {mode === 'signup' && (
              <p className="text-center text-sm text-gray-500 mt-2">
                Want a full profile?{' '}
                <Link to={`/signup/${role}`} onClick={closeAuth} className="text-indigo-700 hover:underline">
                  Fill in the detailed {role} form
                </Link>
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
