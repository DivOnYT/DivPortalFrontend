import React, {useState, useEffect} from 'react';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../components/AuthContext/AuthContext.js"
import { DotLoader, PulseLoader } from 'react-spinners';

import "./Home.css"

const Home = () => {

    const navigate = useNavigate();
    const { TokenCRSF, token } = useAuth();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!token && !TokenCRSF) {
            navigate('/');
        }
    }, [token, TokenCRSF, navigate]);

    return (
        <div className={"HomeDiv"}>
            {isLoading &&
                <div className={"LoadingFrame"}>
                    <div style={{margin: "auto"}}>
                        <DotLoader loading={isLoading} color={"#393d48"} size={100}/>
                    </div>
                    <div className={"LoadingText"}>
                        <h1>Loading</h1>
                        <PulseLoader style={{verticalAlign: 'middle', marginBottom: '-25px'}} color={'#393d48'}
                                     size={10}/>
                    </div>
                    <button onClick={() => navigate("/")}>Salut</button>
                </div>

            }
        </div>
    );
}

export default Home;