import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';

/*
 * Front-end demo authentication.
 * Accounts are kept in the browser's localStorage so the login / sign-up flow works without a backend.
 * Swap these functions for real API calls (e.g. Firebase Auth or your own server) in production.
 * Passwords are never stored: this demo only checks that an account with that email exists.
 */
const AuthContext = createContext(null);
const USERS_KEY = 'econnect_users';
const SESSION_KEY = 'econnect_session';

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read(SESSION_KEY, null));
  const [modal, setModal] = useState({ open: false, mode: 'login', role: 'mentee' });
  const [following, setFollowing] = useState(() => read('econnect_following', []));
  const [joined, setJoined] = useState(() => read('econnect_groups', []));

  useEffect(() => {
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(SESSION_KEY);
  }, [user]);
  useEffect(() => {
    localStorage.setItem('econnect_following', JSON.stringify(following));
  }, [following]);
  useEffect(() => {
    localStorage.setItem('econnect_groups', JSON.stringify(joined));
  }, [joined]);

  const signUp = useCallback(({ name, email, role, ...extra }) => {
    const users = read(USERS_KEY, []);
    if (users.some((u) => u.email === email.toLowerCase())) {
      throw new Error('An account with this email already exists. Please log in.');
    }
    const account = { name, email: email.toLowerCase(), role, ...extra, joined: new Date().toISOString() };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, account]));
    setUser(account);
    return account;
  }, []);

  const logIn = useCallback(({ email, role }) => {
    const account = read(USERS_KEY, []).find((u) => u.email === email.toLowerCase());
    if (!account) throw new Error('No account found with this email. Please sign up first.');
    if (account.role !== role) throw new Error(`This email is registered as a ${account.role}.`);
    setUser(account);
    return account;
  }, []);

  const logOut = useCallback(() => setUser(null), []);
  const openAuth = useCallback((mode = 'login', role = 'mentee') => setModal({ open: true, mode, role }), []);
  const closeAuth = useCallback(() => setModal((m) => ({ ...m, open: false })), []);
  const toggle = (setter) => (id) => setter((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  const value = useMemo(
    () => ({
      user, signUp, logIn, logOut, modal, openAuth, closeAuth,
      following, toggleFollow: toggle(setFollowing),
      joined, toggleJoin: toggle(setJoined),
    }),
    [user, signUp, logIn, logOut, modal, openAuth, closeAuth, following, joined],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = { children: PropTypes.node.isRequired };

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
