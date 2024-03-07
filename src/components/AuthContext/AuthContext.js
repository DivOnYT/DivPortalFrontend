import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();
import SecureLS from 'secure-ls';

const secureLS = new SecureLS();

export const AuthProvider = ({children}) => {
  const apiRoute = 'http://192.168.179.5:5000'

  const [token, setToken] = useState(null);
  const [TokenCRSF, setCRSFToken] = useState(null);
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  console.log(password, email, "éSAlut")
  console.log(secureLS.get("Email"), secureLS.get('Password'))

  const [stayLogged, setStayLogged] = useState(false);
  const [conditions, setConditions] = useState(false);

  const [ErrorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const loginIfStoredCredentials = async () => {
      if (email && password && !(token) && !(TokenCRSF)) {
        handleLogin();
      }
    };

    loginIfStoredCredentials();
  }, [email, password]);

  useEffect(() => {
    const storedEmail = secureLS.get('Email');
    const storedPassword = secureLS.get('Password');

    if (stayLogged && storedEmail && storedPassword) {
      setEmail(storedEmail);
      setPassword(storedPassword);
    }
  }, [stayLogged]);

  useEffect(() => {
    if (token && TokenCRSF) {
      navigate('/home');
    }
  }, [token, TokenCRSF, navigate]);


  const isEmailValid = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const setAuthToken = (newToken) => {
    setToken(newToken);
  };

  const setNewCRSFToken = (newToken) => {
    setCRSFToken(newToken);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (username == "") {
      setErrorMessage("Please enter an username");
      return;
    } else if (!isEmailValid(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    } else if (password == "") {
      setErrorMessage("Please enter a password")
      return;
    } else if (!conditions) {
      setErrorMessage("Please accept the terms and conditions");
      return;
    }

    setErrorMessage("")

    if (username.length < 5) {
      setErrorMessage("Please enter a longer username.");
      return;
    } else if (password.length < 7) {
      setErrorMessage("Please enter a longer password.")
      return;
    }

    const formData = {
      username: username,
      email: email,
      password: password,
    };

    try {
      const response = await fetch(apiRoute + '/register', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json()
          .then((data) => {
            console.log(data, data.token);
            if (data.token && data.CSRFToken) {
              setCRSFToken(data.CSRFToken);
              setAuthToken(data.token);
              navigate("/home");
            } else {
              setErrorMessage(data.message);
            }
          })

    } catch (error) {
      console.error('Error:', error);
    }
  };


  const handleLogin = async (e) => {
    e.preventDefault();

    if (!isEmailValid(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    } else if (password == "") {
      setErrorMessage("Please enter a password")
      return;
    }
    setErrorMessage("")

    if (stayLogged) {
      console.log("Vous avez choisi de vous connecter automatiquement à l'ouverture")
    }

    const formData = {
      email: email,
      password: password,
    };

    try {
      const response = await fetch(apiRoute + '/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json()
          .then((data) => {
            console.log(data, data.token);
            if (data.token && data.CSRFToken) {
              setCRSFToken(data.CSRFToken);
              setAuthToken(data.token);
              if (stayLogged && token && TokenCRSF) {
                secureLS.set("Email", email)
                secureLS.set("Password", password)
                console.log("Successfully stored email and passwords")
              }
              navigate("/home");
            } else {
              setErrorMessage(data.message);
            }
          })

    } catch (error) {
      console.error('Error:', error);
    }
  }

  return (
      <AuthContext.Provider
          value={{
            token,
            TokenCRSF,
            ErrorMessage,
            stayLogged,
            handleLogin,
            handleRegister,
            setPassword,
            setEmail,
            setStayLogged,
            username,
            setUsername,
            conditions,
            setConditions
          }}>
        {children}
      </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};