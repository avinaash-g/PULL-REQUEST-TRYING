import { createContext, useState } from "react";
import API from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (data) => {
    const response = await API.post("/auth/login", data);

    setUser(response.data.user);

    localStorage.setItem("user", JSON.stringify(response.data.user));
  };

  const value = {
    user,
    login,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};