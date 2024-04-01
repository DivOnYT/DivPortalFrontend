import React, {useState} from 'react';
import { BsChevronLeft } from "react-icons/bs";
import "./SoftwarePage.css"
import {Image} from "react-bootstrap";


import ImageCSGO from "../../../assets/pokemon.png"

const SoftwarePage = ({ data, onCardClick }) => {
    const [isHoveredGoBack, setIsHoveredGoBack] = useState(false);

    const handleHoverGoBack = (hover) => {
        setIsHoveredGoBack(h => hover)
    }

    return (
        <div className={"SoftwarePage"}>
            <div className={"header"}>
                <div className={"GoBack"} onClick={() => onCardClick(null)} onMouseEnter={() => handleHoverGoBack(true)}
                     onMouseLeave={() => handleHoverGoBack(false)}>
                    <BsChevronLeft size={40} color={isHoveredGoBack ? "var(--white)" : "var(--secondary-color)"}/>
                </div>
                <div className={"HeaderLeft"}>
                    <h1 className={"SoftwarePageTitle"}>DivPortal</h1>
                </div>
                <br/>
            </div>
            <div className={"content"}>
                <div className={"imageDescription"}>
                    <Image src={ImageCSGO} alt={"ImageDescriptions"}/>
                </div>

                <div className={"contentDescription"}>
                    <h1>Description du produit</h1>
                </div>

            </div>


        </div>
    );

}

export default SoftwarePage;