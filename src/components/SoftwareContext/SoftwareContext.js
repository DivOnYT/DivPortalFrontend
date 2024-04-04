import React, {createContext, useContext, useEffect, useState} from 'react';
import { DotLoader, PulseLoader } from "react-spinners";

const SoftwareContext = createContext();

export const SoftwareProvider = ({children}) => {
    const [isLoading, setIsLoading] = useState(true);
    const apiRoute = 'http://127.0.0.1:5000'

    const [softwareData, setSoftwareData] = useState([]);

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
                setIsLoading(i => true);
            }
        };

        fetchData();
    }, []);




    return (
        <SoftwareContext.Provider value={{isLoading, setIsLoading}}>
            {isLoading ? (
                <div className={"LoadingFrame"}>
                    <div style={{margin: "auto"}}>
                        <DotLoader loading={isLoading} color={"#FFF"} size={100}/>
                    </div>
                    <div className={"LoadingText"}>
                        <h1>Loading</h1>
                        <PulseLoader style={{verticalAlign: 'middle', marginBottom: '-25px'}} color={'#FFF'} size={10}/>
                    </div>
                </div>
            ) : (
                children
            )}
        </SoftwareContext.Provider>
    );
};

export const useSoftware = () => {
    return useContext(SoftwareContext);
};
