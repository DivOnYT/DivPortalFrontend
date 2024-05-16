import React from 'react';
import "./SoftwareCard.css"
import {Image} from "react-bootstrap";

import Star from "../../../assets/star.png"
import ImageCSGO from "../../../assets/csgo.png"
import { useAuth } from "../AuthContext/AuthContext.js"


const SoftwareCard = ({ software }) => {
    const { id, Name, Price, Stars, imageCard, category } = software
    console.log(id)

    const {handleResourceLoad} = useAuth()

    const stars = Array.from({length: Stars}, (_, index) => (
        <Image key={index} src={Star} alt="Star" width={30} height={30}/>

    ));

    return (
        <div className={"SoftwareCard"}>
            <Image className={"ImageDescription"} src={ImageCSGO} alt={"Image For the Game CS GO"}/>
            <div className={"SoftwareTitlePrice"}>
                <h1 className={"SoftwareTitle"}>{Name} </h1>
                <h6 className={"SoftwarePrice"}>{Price + " $"}</h6>
            </div>
            <div className={"SoftwareCategoryStars"}>
                <p className={"SoftwareCategory"}>{category}</p>
                <div>
                    {stars}
                </div>
            </div>
            <div className={"SoftwareGetButton"} onClick={() => handleResourceLoad(id)}>
                <p>GET</p>
            </div>
        </div>
    );
};

export default SoftwareCard;

