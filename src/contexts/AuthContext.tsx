import { createContext, useContext, useState } from 'react';
import type { Role, AuthState } from '../types';

interface AuthContextType extends AuthState {
  login: (role: Role) => void;
  logout: () => void;
  hasPermission: (requiredRole: Role) => boolean;
}

const ROLE_HIERARCHY: Record<Role, number> = { admin: 3, editor: 2, viewer: 1 };

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USERS = {
  admin: { id: 1, name: 'أحمد محمد علي', email: 'admin@dashboard.com', role: 'admin' as Role, avatar: 'أم' },
  editor: { id: 2, name: 'سارة عبدالله', email: 'editor@dashboard.com', role: 'editor' as Role, avatar: 'سع' },
  viewer: { id: 3, name: 'محمد إبراهيم', email: 'viewer@dashboard.com', role: 'viewer' as Role, avatar: 'مإ' },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: DEMO_USERS.admin,
    isAuthenticated: true,
  });

  const login = (role: Role) => {
    setAuthState({ user: DEMO_USERS[role], isAuthenticated: true });
  };

  const logout = () => {
    setAuthState({ user: null, isAuthenticated: false });
  };

  const hasPermission = (requiredRole: Role) => {
    if (!authState.user) return false;
    return ROLE_HIERARCHY[authState.user.role] >= ROLE_HIERARCHY[requiredRole];
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
