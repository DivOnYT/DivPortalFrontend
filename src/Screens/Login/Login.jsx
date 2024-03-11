import React, { useState, useEffect } from 'react';
import './Login.css';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../components/AuthContext/AuthContext.js"
import Checkbox from "@mui/material/Checkbox";

const Login = () => {

    const navigate = useNavigate()
    const { handleLogin, handleAutoLogin, savedMail, savedPassword, setPassword, stayLogged, setEmail, setStayLogged, ErrorMessage } = useAuth();

    useEffect(() => {
        if (savedMail && savedPassword) {
            handleAutoLogin()
        }
    }, [savedMail, savedPassword]);

    const handleCheckboxChange = () => {
        setStayLogged(s => !s);
    };

    return (
        <div className={'mainDiv'}>
            <div className={"LoginFrame"}>
                <h1>Ha, you're back ! </h1>
                <p>We're glad to see you back !!</p>
                <div className={"LoginInputs"}>
                    <label>
                        E-MAIL
                    </label>
                    <input
                        type={'email'}
                        name={'email'}
                        onChange={(e) => setEmail(e.target.value)}
                        pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                        required
                    />
                    <label>
                        PASSWORD
                    </label>
                    <input
                        type={'password'}
                        name={'password'}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <div className={"CheckBoxInputLogin"}>
                        <Checkbox
                            color="primary"
                            checked={stayLogged}
                            onChange={handleCheckboxChange}
                        />
                        <p onClick={handleCheckboxChange}>Remember me.</p>
                    </div>
                    {ErrorMessage &&
                        <p className={"IncorrectLogin"}>{ErrorMessage}</p>
                    }
                    <div className={"LoginButton"} onClick={(e) => handleLogin(e)}>
                        <p>Login</p>
                    </div>
                    <p className={"RegisterText"}>Need an Account ? <a
                        onClick={() => navigate("/register")}>Register</a></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
