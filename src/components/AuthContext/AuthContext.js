import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {DotLoader, PulseLoader} from "react-spinners";

import "./Loading.css"
const { ipcRenderer } = window.require('electron');


const AuthContext = createContext();

export const AuthProvider = ({children}) => {
  const apiRoute = 'http://127.0.0.1:5000'

  const [token, setToken] = useState(null);
  const [TokenCRSF, setCRSFToken] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const [isLogged, setIsLogged] = useState(false)

  const [savedMail, setSavedMail] = useState("")
  const [savedPassword, setSavedPassword] = useState("")

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [stayLogged, setStayLogged] = useState(false);
  const [conditions, setConditions] = useState(false);

  const [ErrorMessage, setErrorMessage] = useState(null);

  const [isLoading, setIsLoading] = useState(false);

  const [softwareData, setSoftwareData] = useState([]);

  const [softwareInfos, setSoftwareInfos] = useState(null)

  const [homePageShowed, setHomePageShowed] = useState(false);

  console.log(softwareInfos, softwareData)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(apiRoute + '/load');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setSoftwareData(data);
        setIsLoading(i => false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(i => false);
      }
    };

    if (homePageShowed && isLogged) {
      fetchData();
    }
  }, [homePageShowed]);


  useEffect(() => {
    if (token && TokenCRSF && isLogged) {
      navigate('/home');
    } else if (!isLogged && location.pathname !== "/register"){
      navigate("/")
    }

  }, [token, TokenCRSF, navigate, isLogged]);

  useEffect(() => {


    if (password == "" && email == "") {
      setToken(t => null)
      setCRSFToken(c => null)
      setErrorMessage(e => null)
      setConditions(c => false)
      setStayLogged(s => false)
      setUsername(u => "")
      setSavedMail(s => "")
      setSavedPassword(s => "")
      navigate("/")
      setIsLogged(i => false)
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
    setIsLoading(i => false)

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
              setIsLogged(i => true)
            } else {
              setErrorMessage(data.message);
            }

          })

    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleAutoLogin = async () => {
    setIsLoading(i => false)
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
                setIsLogged(i => true)
              } else {
                setErrorMessage(data.message);

                ipcRenderer.send('save-credentials', "", "");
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

    setIsLoading(i => false)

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
              }
              navigate("/home");
              setIsLogged(i => true)
            } else {
              setErrorMessage(data.message);
            }
          })


    } catch (error) {
      console.error('Error:', error);
    }
  }

  const handleResourceLoad = async (id) => {
    if (isLogged) {
      try {
        const response = await fetch(apiRoute + '/load', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(id),
        });

        await response.json()
            .then((data) => {
              if (data.error === undefined) {
                console.log("Loading id ", id)
                setSoftwareInfos(data)
              } else {
                console.log("There was an error while fetching the data\n", "Error : ", data.error)
              }
            })
      } catch (error) {
        console.error('Error:', error);
      }
    } else {
      navigate("/home")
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
            handleResourceLoad,
            softwareInfos,
            setSoftwareInfos,
            savedMail,
            savedPassword,
            setPassword,
            setEmail,
            setStayLogged,
            username,
            setUsername,
            conditions,
            setConditions,
            softwareData,
            homePageShowed,
            setHomePageShowed
          }}>
        {isLoading ? (
            <div className={"LoadFrame"}>
              <div className={"LoadingFrame"}>
                <div style={{margin: "auto"}}>
                  <DotLoader loading={isLoading} color={"#FFF"} size={100}/>
                </div>
                <div className={"LoadingText"}>
                  <h1>Loading</h1>
                  <PulseLoader style={{verticalAlign: 'middle', marginBottom: '-25px'}} color={'#FFF'} size={10}/>
                </div>
              </div>

            </div>

        ) : (
            children
        )}
      </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};