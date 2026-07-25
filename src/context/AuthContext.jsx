import { createContext, useMemo, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const isLogin = (email, password) => {
    console.log("Login attempt:", { email, password });
    setUser({ email });
  };

  const registerUser = (userData) => {
    console.log("Register attempt:", userData);
    setUser(userData);
  };

  const value = useMemo(
    () => ({ user, isLogin, registerUser }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
