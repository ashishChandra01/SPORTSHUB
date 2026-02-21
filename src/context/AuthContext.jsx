// context/AuthContext.js
import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Load session from localStorage on app start
  useEffect(() => {
    const checkUser = () => {
      try {
        const savedUser = localStorage.getItem("sportshub_user");
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
        localStorage.removeItem("sportshub_user");
      } finally {
        setLoading(false);
      }
    };
    checkUser();
  }, []);

  // 2. Login: Save session
  const login = (userData) => {
    localStorage.setItem("sportshub_user", JSON.stringify(userData));
    setUser(userData);
  };

  // 3. Signup: Save session
  const signup = (userData) => {
    localStorage.setItem("sportshub_user", JSON.stringify(userData));
    setUser(userData);
  };

  // 4. Logout: Clear session
  const logout = () => {
    localStorage.removeItem("sportshub_user");
    setUser(null);
    // Optional: Clear cart on logout
    // localStorage.removeItem("SPORTSHUB_cart"); 
  };

  // 5. Update Profile: Updates both current session and the "database" array
  const updateProfile = (updatedData) => {
    if (!user) return;

    // Create the new user object
    const newUser = { ...user, ...updatedData };

    // Update State
    setUser(newUser);

    // Update Current Session in LocalStorage
    localStorage.setItem("sportshub_user", JSON.stringify(newUser));

    // Update the User in the "Mock Database" (sportshub_users array)
    try {
      const allUsers = JSON.parse(localStorage.getItem("sportshub_users")) || [];
      const newAllUsers = allUsers.map((u) => 
        u.email === user.email ? newUser : u
      );
      localStorage.setItem("sportshub_users", JSON.stringify(newAllUsers));
    } catch (error) {
      console.error("Error updating user database:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      signup, 
      logout, 
      updateProfile, // Added here
      loading 
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);