import React from 'react';
import "./SoftwareSection.css"

import SoftwareCard from "../SoftwareCard/SoftwareCard.jsx";

const SoftwareSection = ({ data }) => {
    const { name, softwares } = data;

    return (
        <div className={"SoftwareSection"}>
            <h2 className={"SoftwareSectionTitle"}>{name}</h2>
            <div className={"SoftwareCards"}>
                {softwares && softwares.map((software, index) => (
                    <SoftwareCard key={index} software={software}/>
                ))}
            </div>
        </div>
    );
};

export default SoftwareSection;

