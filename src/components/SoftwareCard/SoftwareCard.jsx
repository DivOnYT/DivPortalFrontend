import React from 'react';
import "./SoftwareCard.css"
import {Image} from "react-bootstrap";

import Star from "../../../assets/star.png"
import ImageCSGO from "../../../assets/csgo.png"


const SoftwareCard = ({ software, onClick }) => {
    const { Game, Price, category } = software

    const stars = Array.from({length: 3}, (_, index) => (
        <Image key={index} src={Star} alt="Star" width={30} height={30}/>

    ));

    return (
        <div className={"SoftwareCard"}>
            <Image className={"ImageDescription"} src={ImageCSGO} alt={"Image For the Game CS GO"}/>
            <div className={"SoftwareTitlePrice"}>
                <h1 className={"SoftwareTitle"}>{Game} </h1>
                <h6 className={"SoftwarePrice"}>{Price + " $"}</h6>
            </div>
            <div className={"SoftwareCategoryStars"}>
                <p className={"SoftwareCategory"}>{category}</p>
                <div>
                    {stars}
                </div>
            </div>
            <div className={"SoftwareGetButton"} onClick={onClick}>
                <p>GET</p>
            </div>
        </div>
    );
};

export default SoftwareCard;

