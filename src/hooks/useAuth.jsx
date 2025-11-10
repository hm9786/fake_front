import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiClient } from "../lib/apiClient";

const initialState = { loading: true, user: null };
const AuthContext = createContext(null);

function useProvideAuth() {
  const [state, setState] = useState(initialState);

  const fetchMe = async () => {
    try {
      const { data } = await apiClient.get("/auth/me");
      if (data?.authenticated && data?.user) {
        setState({ loading: false, user: data.user });
      } else {
        setState({ loading: false, user: null });
      }
    } catch {
      setState({ loading: false, user: null });
    }
  };

  useEffect(() => {
    fetchMe();
  }, []);

  const login = async (email, password) => {
    const { data } = await apiClient.post("/auth/login", { email, password });
    if (data?.success && data?.user) {
      setState({ loading: false, user: data.user });
    }
    return data;
  };

  const logout = async () => {
    try {
      await apiClient.post("/auth/logout");
    } finally {
      setState({ loading: false, user: null });
    }
  };

  const value = useMemo(
    () => ({
      ...state,
      login,
      logout,
      refresh: fetchMe,
    }),
    [state]
  );

  return value;
}

export function AuthProvider({ children }) {
  const auth = useProvideAuth();

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth는 AuthProvider 내부에서만 사용할 수 있습니다.");
  }
  return context;
}


