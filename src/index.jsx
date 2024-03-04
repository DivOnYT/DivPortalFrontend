import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './Screens/Login/Login.jsx';
import Home from './Screens/Home/Home.jsx'
import Register from "./Screens/Register/Register.jsx";
import {AuthProvider} from './components/AuthContext/AuthContext.js'
import './index.css'

import MyImage from "../assets/Logo.png"

const root = createRoot(document.getElementById('root'));

const { ipcRenderer } = window.require('electron')

const version = require('../package.json').version;

const App = () => {
    const closeApp = () => {
        ipcRenderer.send('fermer-application')
        console.log('fermer-application')
    }

    const minimizeApp = () => {
        ipcRenderer.send('minimze-application')
    }

    const extendApp = () => {
        ipcRenderer.send('extend-application')
    }

    return (
        <div className={"MainDiv"}>

            <div className={"NavBarMainDiv"}>
                <h1 className={"Title"}>DivPortal v{version[0]}</h1>
                <div className={"CloseButtonContainer"}>
                    <button className={'CloseButton'} onClick={closeApp}>X</button>
                    <button className={'Button'} onClick={extendApp}>+</button>
                    <button className={'Button'} onClick={minimizeApp}>-</button>
                </div>
            </div>

            <Router>
                <AuthProvider>
                    <Routes>
                        <Route path="/" element={<Login/>}/>
                        <Route path="/home" element={<Home/>}/>
                        <Route path={"/register"} element={<Register/>}/>
                    </Routes>
                </AuthProvider>
            </Router>
        </div>
    );
}

root.render(<App/>);
