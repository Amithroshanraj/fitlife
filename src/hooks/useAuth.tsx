import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

type LocalUser = {
  name: string;
  email: string;
  password: string;
};

interface AuthContextType {
  user: LocalUser | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = 'fitlife_users';
const SESSION_KEY = 'fitlife_session';

type Session = {
  isLoggedIn: boolean;
  user: LocalUser;
};

function loadUsers(): LocalUser[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as LocalUser[]) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: LocalUser[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadSession(): Session | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

function saveSession(session: Session | null) {
  if (typeof window === 'undefined') return;
  if (session) {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } else {
    window.localStorage.removeItem(SESSION_KEY);
  }
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = loadSession();
    if (session?.isLoggedIn && session.user) {
      setUser(session.user);
    }
    setLoading(false);
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    const users = loadUsers();
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return { error: new Error('This email is already registered. Please log in instead.') };
    }

    const newUser: LocalUser = {
      name: fullName,
      email,
      password,
    };

    const updated = [...users, newUser];
    saveUsers(updated);

    // Don't automatically log in after signup
    // const session: Session = { isLoggedIn: true, user: newUser };
    // saveSession(session);
    // setUser(newUser);

    return { error: null };
  };

  const signIn = async (email: string, password: string) => {
    const users = loadUsers();
    const existing = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );

    if (!existing) {
      return { error: new Error('Invalid email or password.') };
    }

    const session: Session = { isLoggedIn: true, user: existing };
    saveSession(session);
    setUser(existing);

    return { error: null };
  };

  const signOut = async () => {
    saveSession(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
