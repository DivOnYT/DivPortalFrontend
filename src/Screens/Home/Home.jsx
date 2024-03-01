import React, { useState, useEffect } from 'react';
import './Home.css';
import { Button } from "react-bootstrap";

const Home = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [csrfToken, setCsrfToken] = useState('');

    useEffect(() => {
        const fetchCSRFToken = async () => {
            try {
                const response = await fetch('http://192.168.178.88:5000/csrf-token', {
                    method: 'GET',
                });

                const { csrf_token } = await response.json();

                console.log(csrf_token)
                setCsrfToken(c => csrf_token);
            } catch (error) {
                console.error('Error fetching CSRF token:', error);
            }
        };

        fetchCSRFToken();
    }, []);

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
                    'X-CSRFToken': csrfToken,
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            console.log(data);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <div className={'mainDiv'}>
            <h1>Texte1</h1>
            <p>Paragraphe 1</p>
            <label>
                Email :
                <input
                    type={'text'}
                    name={'name'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </label>
            <label>
                Password
                <input
                    type={'password'}
                    name={'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </label>
            <Button onClick={handleSubmit}>Submit</Button>
        </div>
    );
};

export default Home;
