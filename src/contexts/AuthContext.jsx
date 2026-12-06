import { createContext, useContext } from 'react';
import uuid from 'react-native-uuid';
import { useStorageState } from '../hooks/useStorageState';
import { getSecureItem, setSecureItem } from '../utils/secureStorage';

const USERS_KEY = 'cookbook.users';
const SESSION_KEY = 'cookbook.session';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const DEMO_ACCOUNT = {
  id: 'demo-chef',
  name: 'Demo Chef',
  email: 'chef@cookbook.app',
  password: 'cookbook123',
};

const AuthContext = createContext(null);

function normalizeEmail(email) {
  return String(email ?? '').trim().toLowerCase();
}

function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

function parseSession(value) {
  if (!value) {
    return { token: null, user: null };
  }

  try {
    const parsed = JSON.parse(value);
    if (!parsed?.token || !parsed?.user?.id || !parsed?.user?.email) {
      return { token: null, user: null };
    }

    return {
      token: parsed.token,
      user: toPublicUser(parsed.user),
    };
  } catch {
    return { token: null, user: null };
  }
}

async function readUsers() {
  const raw = await getSecureItem(USERS_KEY);

  if (!raw) {
    const seeded = [DEMO_ACCOUNT];
    await setSecureItem(USERS_KEY, JSON.stringify(seeded));
    return seeded;
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [DEMO_ACCOUNT];
  } catch {
    return [DEMO_ACCOUNT];
  }
}

export function useAuth() {
  const value = useContext(AuthContext);

  if (!value) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return value;
}

export function AuthProvider({ children }) {
  const [[isLoading, sessionValue], setSessionValue] = useStorageState(SESSION_KEY);
  const { token, user } = parseSession(sessionValue);

  const persistSession = async (nextUser) => {
    const nextToken = String(uuid.v4());
    await setSessionValue(
      JSON.stringify({
        token: nextToken,
        user: toPublicUser(nextUser),
      })
    );
  };

  const login = async (email, password) => {
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail || !password) {
      throw new Error('Email and password are required.');
    }

    const users = await readUsers();
    const match = users.find(
      (item) =>
        normalizeEmail(item.email) === normalizedEmail && item.password === password
    );

    if (!match) {
      throw new Error('Invalid email or password.');
    }

    await persistSession(match);
  };

  const register = async (name, email, password) => {
    const trimmedName = String(name ?? '').trim();
    const normalizedEmail = normalizeEmail(email);

    if (!trimmedName) {
      throw new Error('Name is required.');
    }

    if (!normalizedEmail) {
      throw new Error('Email is required.');
    }

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      throw new Error('Enter a valid email address.');
    }

    if (!password) {
      throw new Error('Password is required.');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    const users = await readUsers();
    const emailTaken = users.some(
      (item) => normalizeEmail(item.email) === normalizedEmail
    );

    if (emailTaken) {
      throw new Error('An account with this email already exists.');
    }

    const nextUser = {
      id: String(uuid.v4()),
      name: trimmedName,
      email: normalizedEmail,
      password,
    };

    await setSecureItem(USERS_KEY, JSON.stringify([...users, nextUser]));
    await persistSession(nextUser);
  };

  const logout = async () => {
    await setSessionValue(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
