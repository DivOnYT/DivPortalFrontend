import React, { useState, useEffect } from 'react';
import './Register.css';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../components/AuthContext/AuthContext.js"
import Checkbox from '@mui/material/Checkbox';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [conditions, setConditions] = useState(false);


    const navigate = useNavigate()
    const {setAuthToken, TokenCRSF, token} = useAuth();
    const { CRSFToken, setCRSFToken } = useAuth();
    const [ErrorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
        if (token && CRSFToken) {
            navigate("/home")
        }
    }, [token, TokenCRSF, navigate]);

    const handleCheckboxChange = () => {
        setConditions(c => !c);
    };

    const isEmailValid = (email) => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    };

    const handleSubmit = async (e) => {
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

        const formData = {
            username: username,
            email: email,
            password: password,
        };

        try {
            const response = await fetch('http://192.168.178.88:5000/register', {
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

    return (
        <div className={'RegisterDiv'}>
            <div className={"RegisterFrame"}>
                <h1>Register</h1>
                <div className={"RegisterInputs"}>
                    <label>
                        USERNAME
                    </label>
                    <input
                        type={'text'}
                        name={'username'}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <label>
                        E-MAIL
                    </label>
                    <input
                        type={'email'}
                        name={'email'}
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
                    <div className={"CheckBoxInput"}>
                        <Checkbox
                            color="primary"
                            checked={conditions}
                            onChange={handleCheckboxChange}
                        />
                        <p onClick={handleCheckboxChange}>Vous acceptez les <a>Conditions Générales</a>. Et la <a> Politique de confidentialité</a> de DivPortal.</p>
                    </div>
                    {ErrorMessage &&
                        <p className={"IncorrectRegister"}>{ErrorMessage}</p>
                    }
                    <div className={"RegisterButton"} onClick={handleSubmit}>
                        <p>Register</p>
                    </div>
                    <p className={"LoginText"}>Already have an Account ? <a onClick={() => navigate("/")}>Login</a></p>
                </div>
            </div>
        </div>
    );
}

export default Register;