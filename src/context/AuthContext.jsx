import { createContext, useContext, useState } from "react";
import { api } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const res = await api.login({ email, password });

    setUser(res.user);
    localStorage.userId = res.userId; // Store userId in localStorage for later use
    // localStorage.setItem("token", res.token);
  };

  const logout = () => {
    setUser(null);
    // localStorage.removeItem("token");
    localStorage.removeItem("userId");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
