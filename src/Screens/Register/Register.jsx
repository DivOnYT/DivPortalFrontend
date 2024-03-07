import React, { useState, useEffect } from 'react';
import './Register.css';
import {useNavigate} from "react-router-dom";
import { useAuth } from "../../components/AuthContext/AuthContext.js"
import Checkbox from '@mui/material/Checkbox';

const Register = () => {
    const navigate = useNavigate()
    const { handleRegister, setPassword, setUsername, conditions, setEmail, setConditions, ErrorMessage } = useAuth();

    const handleCheckboxChange = () => {
        setConditions(c => !c);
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
                    <div className={"CheckBoxInputRegister"}>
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
                    <div className={"RegisterButton"} onClick={(e) => handleRegister(e)}>
                        <p>Register</p>
                    </div>
                    <p className={"LoginText"}>Already have an Account ? <a onClick={() => navigate("/")}>Login</a></p>
                </div>
            </div>
        </div>
    );
}

export default Register;