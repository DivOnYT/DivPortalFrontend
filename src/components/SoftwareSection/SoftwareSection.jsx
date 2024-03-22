import React, { useRef, useState } from 'react';
import "./SoftwareSection.css"

import SoftwareCard from "../SoftwareCard/SoftwareCard.jsx";

const SoftwareSection = ({ data }) => {
    const { name, softwares } = data;

    const [scrollPosition, setScrollPosition] = useState(0);

    const containerRef = useRef();

    return (
        <div className={"SoftwareSection"}>
            <h2 className={"SoftwareSectionTitle"}>{name}</h2>
            <div className={"container"}>
                <div ref={containerRef}>
                    <div className={"SoftwareCards"}>
                        {softwares && softwares.map((software, index) => (
                            <SoftwareCard key={index} software={software}/>
                        ))}
                    </div>

                </div>
            </div>
            <button>Scroll Right</button>
        </div>
    );
};

export default SoftwareSection;

