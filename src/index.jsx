import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './components/Home.jsx';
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
                    <img src={MyImage} width={20} height={20} alt={"Salut"}/>
                    <button className={'CloseButton'} onClick={minimizeApp}>-</button>
                    <button className={'CloseButton'} onClick={extendApp}>+</button>
                </div>
            </div>

            <Router>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                </Routes>
            </Router>
        </div>
    );
}

root.render(<App/>);
