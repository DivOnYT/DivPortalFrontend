import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [TokenCRSF, setCRSFToken] = useState(null);

  const setAuthToken = (newToken) => {
    setToken(newToken);
  };

  const setNewCRSFToken = (newToken) => {
      setCRSFToken(newToken);
  }

  return (
    <AuthContext.Provider value={{ token, setAuthToken, TokenCRSF, setCRSFToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
