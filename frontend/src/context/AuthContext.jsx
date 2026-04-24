import { createContext, useState, useEffect } from "react";
import api from "../services/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("@LabMilitar:user");
    const storedToken = localStorage.getItem("@LabMilitar:token");

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      api.defaults.headers.Authorization = `Bearer ${storedToken}`;
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    const response = await api.post("/login", { username, password });
    const { user, token } = response.data;
    
    localStorage.setItem("@LabMilitar:user", JSON.stringify(user));
    localStorage.setItem("@LabMilitar:token", token);
    
    setUser(user);
    api.defaults.headers.Authorization = `Bearer ${token}`;
  };

  const logout = () => {
    localStorage.removeItem("@LabMilitar:user");
    localStorage.removeItem("@LabMilitar:token");
    setUser(null);
    delete api.defaults.headers.Authorization;
  };

  return (
    <AuthContext.Provider value={{ authenticated: !!user, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
