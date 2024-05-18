import React, { useState } from 'react';
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import "./SoftwarePage.css";
import { Image } from "react-bootstrap";
import { useAuth } from "../AuthContext/AuthContext.js";

import Star from "../../../assets/star.png";
import Pokemon from "../../../assets/pokemonLogo.png";

const SoftwarePage = () => {
    const { setSoftwareInfos, softwareInfos } = useAuth();
    const [isHoveredGoBack, setIsHoveredGoBack] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const stars = Array.from({ length: Math.round(softwareInfos.moyenne)+1 }, (_, index) => (
        <Image key={index} src={Star} alt="Star" width={30} height={30} />
    ));

    const handleHoverGoBack = (hover) => {
        setIsHoveredGoBack(h => hover);
    };

    const handleNextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % softwareInfos.images.length);
    };

    const handlePreviousImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex - 1 + softwareInfos.images.length) % softwareInfos.images.length);
    };

    return (
        <div className={"SoftwarePage"}>
            <div className={"header"}>
                <div className={"GoBack"} onClick={() => setSoftwareInfos(null)} onMouseEnter={() => handleHoverGoBack(true)}
                    onMouseLeave={() => handleHoverGoBack(false)}>
                    <BsChevronLeft size={40} color={isHoveredGoBack ? "var(--white)" : "var(--secondary-color)"} />
                </div>
                <div className={"HeaderLeft"}>
                    <h1 className={"SoftwarePageTitle"}>Pokémon</h1>
                </div>
                <br/>
            </div>
            <div className={"content"}>
                <div className={"imageDescription"}>
                    <div onClick={handlePreviousImage} style={{ cursor: 'pointer' }}>
                        <BsChevronLeft size={40} color={"var(--fourth-color)"} />
                    </div>

                    <div className={"image"}>
                        <Image
                            src={`data:image/png;base64,${softwareInfos.images[currentImageIndex]}`}
                            alt={`Image ${currentImageIndex}`}
                            style={{
                                display: "block",
                                margin: "auto",
                                borderRadius: "var(--border-radius)",
                                maxWidth: "100%",
                                maxHeight: "100%",
                                width: "auto",
                                height: "auto"
                            }}
                        />
                    </div>
                    <div onClick={handleNextImage} style={{ cursor: 'pointer' }}>
                        <BsChevronRight size={40} color={"var(--fourth-color)"} />
                    </div>
                </div>

                <div className={"contentDescriptionDiv"}>
                    <div className={"contentDiv"}>
                        <div className={"contentDescription"}>
                            <h1 className={"Description"}>{softwareInfos.description}</h1>
                        </div>
                        <div className={"RatingsDescription"}>
                            <div className={"starsDescription"}>
                                {stars}
                            </div>
                            <h1 className={"RatingText"}>
                                {softwareInfos.total} ratings
                            </h1>
                        </div>
                    </div>
                </div>
                <div className={"paymentLinker"}>
                    <div className={"SoftwareGetButton"}>
                        <p>GET</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SoftwarePage;
