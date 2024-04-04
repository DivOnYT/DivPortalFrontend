import React, { createContext, useContext, useEffect, useState } from 'react';
import {DotLoader, PulseLoader} from "react-spinners";


const SoftwareContext = createContext();

export const SoftwareProvider = ({children}) => {
    const [isLoading, setIsLoading] = useState(true)

    return (
        <SoftwareContext.Provider
            value={{}}>
            {isLoading ? (
                <div className={"LoadingFrame"}>
                    <div style={{margin: "auto"}}>
                        <DotLoader loading={isLoading} color={"#FFF"} size={100}/>
                    </div>
                    <div className={"LoadingText"}>
                        <h1>Loading</h1>
                        <PulseLoader style={{verticalAlign: 'middle', marginBottom: '-25px'}} color={'#FFF'}
                                     size={10}/>
                    </div>
                </div>
            ) : (
                {children}
            )}
        </SoftwareContext.Provider>
    );
};

export const useSoftware = () => {
  return useContext(SoftwareContext);
};