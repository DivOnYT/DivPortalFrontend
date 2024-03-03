import React, { useState, useEffect } from 'react';
import './Login.css';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../components/AuthContext/AuthContext.js"

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate()
    const {setAuthToken} = useAuth();
    const { CRSFToken, setCRSFToken } = useAuth();
    const [ErrorMessage, setErrorMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = {
            email: email,
            password: password,
        };

        try {
            const response = await fetch('http://192.168.178.88:5000/login', {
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
                                    navigate("/home");
                                } else {
                                    setErrorMessage(data.message);
                                }
                })

        } catch (error) {
            console.error('Error:', error);
        }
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
                        type={'text'}
                        name={'name'}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label>
                        PASSWORD
                    </label>
                    <input
                        type={'password'}
                        name={'password'}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {ErrorMessage &&
                        <p className={"IncorrectLogin"}>{ErrorMessage}</p>
                    }
                    <div className={"LoginButton"} onClick={handleSubmit}>
                        <p>Login</p>
                    </div>
                    <p className={"RegisterText"}>Need an Account ? <a>Register</a></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
