import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiRequest } from './api.js';
import { AuthContext } from './authContext.js';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On page load, ask the server whether the login cookie still belongs to a signed-in user.
  useEffect(() => {
    apiRequest('/auth/me', { method: 'GET' })
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiRequest('/auth/logout');
    } catch {
      /* even if the request fails, forget the user in the UI */
    } finally {
      setUser(null);
    }
  }, []);

  const value = useMemo(() => ({ user, setUser, loading, logout }), [user, loading, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
