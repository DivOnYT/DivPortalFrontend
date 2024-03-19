import React from 'react';
import "./SoftwareCard.css"

const SoftwareCard = ({ software }) => {
    console.log(software)

    return (
        <div className={"SoftwareCard"}>
            <h1>{software.Game} </h1>
            <h1>{software.Price} $</h1>
            <h1>{software.Game} </h1>
            <h1>{software.Price} $</h1>
        </div>
    );
};

export default SoftwareCard;

