import { createContext, useContext, useState } from "react";

const AuthContext = createContext(); // DO NOT EXPORT THIS DIRECTLY

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  // Save JWT token
  const saveToken = (tk) => {
    localStorage.setItem("token", tk);
    setToken(tk);
  };

  // Remove JWT token
  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  // LOGIN USER
  const loginUser = async (username, password) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return { error: data.message || "Login failed" };
      }

      saveToken(data.token);
      return { success: true };
    } catch (error) {
      return { error: "Server error" };
    }
  };

  // REGISTER USER
  const registerUser = async (username, password) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return { error: data.message || "Registration failed" };
      }

      return { success: true };
    } catch (error) {
      return { error: "Server error" };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        saveToken,
        logout,
        loginUser,
        registerUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// HOW TO ACCESS TOKEN ANYWHERE
export const useAuth = () => useContext(AuthContext);