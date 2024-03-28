import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
const { ipcRenderer } = window.require('electron');


const AuthContext = createContext();

export const AuthProvider = ({children}) => {
  const apiRoute = 'http://127.0.0.1:5000'

  const [token, setToken] = useState(null);
  const [TokenCRSF, setCRSFToken] = useState(null);
  const navigate = useNavigate();

  const [savedMail, setSavedMail] = useState("")
  const [savedPassword, setSavedPassword] = useState("")

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [stayLogged, setStayLogged] = useState(false);
  const [conditions, setConditions] = useState(false);

  const [ErrorMessage, setErrorMessage] = useState(null);


  useEffect(() => {
    if (token && TokenCRSF) {
      navigate('/home');
    }

  }, [token, TokenCRSF, navigate]);

  useEffect(() => {
    console.log(password, email);


    if (password == "" && email == "") {
      console.log("Supprimé")
      setToken(t => null)
      setCRSFToken(c => null)
      setErrorMessage(e => null)
      setConditions(c => false)
      setStayLogged(s => false)
      setUsername(u => "")
      setSavedMail(s => "")
      setSavedPassword(s => "")
      navigate("/")
    }

  }, [password, email]);


  useEffect(() => {
    const retrieveStoredCredentials = async () => {
      ipcRenderer.send('get-credentials');
      ipcRenderer.once('retrieve-credentials', (event, email, password) => {
        setSavedMail(savedMail => (email || ""));
        setSavedPassword(savedpassword => (password || ""));
      });
    };

    retrieveStoredCredentials();
  }, []);


  const isEmailValid = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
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
            if (data.token && data.CSRFToken) {
              setCRSFToken(c => data.CSRFToken);
              setToken(t => data.token);
              navigate("/home");
            } else {
              setErrorMessage(data.message);
            }
          })

    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleAutoLogin = async () => {
    if (savedMail && savedPassword) {
      const formData = {
        email: savedMail,
        password: savedPassword,
      };
      try {
        const response = await fetch(apiRoute + '/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        await response.json()
            .then((data) => {
              if (data.token && data.CSRFToken) {
                setCRSFToken(c => data.CSRFToken);
                setToken(t => data.token);
                navigate("/home");
              } else {
                setErrorMessage(data.message);

                ipcRenderer.send('save-credentials', "", "");
                console.log("Removed password because not found");
              }
            })

      } catch (error) {
        console.error('Error:', error);
      }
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

      await response.json()
          .then((data) => {
            if (data.token && data.CSRFToken) {
              setCRSFToken(c => data.CSRFToken);
              setToken(t => data.token);
              if (stayLogged) {
                ipcRenderer.send('save-credentials', email, password);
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
            handleAutoLogin,
            handleLogin,
            handleRegister,
            savedMail,
            savedPassword,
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