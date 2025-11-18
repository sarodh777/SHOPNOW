import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';

const USERS_KEY = 'shopper:users';
const CURRENT_USER_KEY = 'shopper:currentUser';
const ACTIVITY_KEY = 'shopper:activity';

const defaultAdmin = {
  id: 'admin-1',
  name: 'Store Admin',
  email: 'admin@shopper.com',
  password: 'admin123',
  role: 'admin',
  createdAt: new Date('2024-01-01T00:00:00.000Z').toISOString(),
};

const safeRead = (key, fallback) => {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const stored = window.localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    console.warn(`Unable to read ${key} from storage`, error);
    return fallback;
  }
};

const safeWrite = (key, value) => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Unable to write ${key} to storage`, error);
  }
};

const createActivityEntry = (type, user, message) => ({
  id: `${type}-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
  type,
  timestamp: new Date().toISOString(),
  message,
  user: user
    ? {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      }
    : null,
});

export const AuthContext = createContext({
  currentUser: null,
  users: [],
  activityLog: [],
  register: () => ({ ok: false }),
  login: () => ({ ok: false }),
  logout: () => ({ ok: false }),
  clearActivity: () => {},
});

const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const storedUsers = safeRead(USERS_KEY, null);
    if (storedUsers && storedUsers.length) {
      return storedUsers;
    }
    return [defaultAdmin];
  });

  const [currentUser, setCurrentUser] = useState(() => safeRead(CURRENT_USER_KEY, null));
  const [activityLog, setActivityLog] = useState(() => safeRead(ACTIVITY_KEY, []));

  useEffect(() => {
    safeWrite(USERS_KEY, users);
  }, [users]);

  useEffect(() => {
    safeWrite(CURRENT_USER_KEY, currentUser);
  }, [currentUser]);

  useEffect(() => {
    safeWrite(ACTIVITY_KEY, activityLog);
  }, [activityLog]);

  const appendActivity = useCallback((entry) => {
    setActivityLog((prev) => [entry, ...prev].slice(0, 100));
  }, []);

  const register = useCallback(
    ({ name, email, password }) => {
      if (!name || !name.trim()) {
        return { ok: false, message: 'Name is required.' };
      }
      if (!email || !email.trim()) {
        return { ok: false, message: 'Email is required.' };
      }
      if (!password || password.length < 6) {
        return { ok: false, message: 'Password must be at least 6 characters.' };
      }

      const normalizedEmail = email.trim().toLowerCase();
      const userExists = users.some((user) => user.email === normalizedEmail);

      if (userExists) {
        return { ok: false, message: 'Email already in use. Try logging in instead.' };
      }

      const newUser = {
        id: `user-${Date.now()}`,
        name: name.trim(),
        email: normalizedEmail,
        password,
        role: 'user',
        createdAt: new Date().toISOString(),
      };

      setUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);

      appendActivity(createActivityEntry('register', newUser, `${newUser.name} created an account.`));
      appendActivity(createActivityEntry('login', newUser, `${newUser.name} logged in.`));

      return { ok: true, user: newUser };
    },
    [appendActivity, users]
  );

  const login = useCallback(
    ({ email, password }) => {
      if (!email || !password) {
        return { ok: false, message: 'Email and password are required.' };
      }

      const normalizedEmail = email.trim().toLowerCase();
      const existingUser = users.find((user) => user.email === normalizedEmail);

      if (!existingUser || existingUser.password !== password) {
        return { ok: false, message: 'Invalid email or password.' };
      }

      setCurrentUser(existingUser);
      appendActivity(createActivityEntry('login', existingUser, `${existingUser.name} logged in.`));

      return { ok: true, user: existingUser };
    },
    [appendActivity, users]
  );

  const logout = useCallback(() => {
    if (!currentUser) {
      return { ok: false, message: 'No user is logged in.' };
    }

    appendActivity(createActivityEntry('logout', currentUser, `${currentUser.name} logged out.`));
    setCurrentUser(null);

    return { ok: true };
  }, [appendActivity, currentUser]);

  const clearActivity = useCallback(() => {
    setActivityLog([]);
  }, []);

  const value = useMemo(
    () => ({
      currentUser,
      users,
      activityLog,
      register,
      login,
      logout,
      clearActivity,
    }),
    [activityLog, clearActivity, currentUser, login, logout, register, users]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;


