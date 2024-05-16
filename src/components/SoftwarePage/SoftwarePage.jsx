import React, {useState} from 'react';
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import "./SoftwarePage.css"
import {Image} from "react-bootstrap";
import {useAuth} from "../AuthContext/AuthContext.js"

import Star from "../../../assets/star.png"
import Pokemon from "../../../assets/pokemonLogo.png"
import PokemonAsset from "../../../assets/pokemon.png"

const SoftwarePage = ({ data }) => {
    const {setSoftwareInfos} = useAuth()
    const [isHoveredGoBack, setIsHoveredGoBack] = useState(false);
    const stars = Array.from({length: 3}, (_, index) => (
        <Image key={index} src={Star} alt="Star" width={30} height={30}/>

    ));

    const handleHoverGoBack = (hover) => {
        setIsHoveredGoBack(h => hover)
    }

    return (
        <div className={"SoftwarePage"}>
            <div className={"header"}>
                <div className={"GoBack"} onClick={() => setSoftwareInfos(null)} onMouseEnter={() => handleHoverGoBack(true)}
                     onMouseLeave={() => handleHoverGoBack(false)}>
                    <BsChevronLeft size={40} color={isHoveredGoBack ? "var(--white)" : "var(--secondary-color)"}/>
                </div>
                <div className={"HeaderLeft"}>
                    <h1 className={"SoftwarePageTitle"}>Pokémon</h1>
                </div>
                <Image src={Pokemon} width={120} height={100} alt={"Alt"} style={{marginRight: 20}}/>
            </div>
            <div className={"content"}>
                <div className={"imageDescription"}>
                    <div>
                        <BsChevronLeft size={40} color={"var(--fourth-color)"}/>
                    </div>

                    <div className={"image"}>
                        <Image src={PokemonAsset} alt={"ImageDescriptions"} style={{
                            display: "block",
                            margin: "auto",
                            borderRadius: "var(--border-radius)",
                            width: "80%",
                            height: "80%"
                        }}/>
                    </div>
                    <div>
                        <BsChevronRight size={40} color={"var(--fourth-color)"}/>
                    </div>

                </div>

                <div className={"contentDescriptionDiv"}>
                    <div className={"contentDiv"}>
                        <div className={"contentDescription"}>
                            <h1 className={"Description"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                                Praesent consectetur in augue eu consectetur. Nunc elementum lectus ac condimentum
                                rutrum. Suspendisse pretium ultricies est, quis suscipit urna sollicitudin sed. Ut
                                dapibus sed nulla ac faucibus. Suspendisse nec molestie dui. Quisque dignissim magna sit
                                amet finibus feugiat.</h1>
                        </div>
                        <div className={"RatingsDescription"}>
                            <div className={"starsDescription"}>
                                {stars}
                            </div>
                            <h1 className={"RatingText"}>
                                1090 ratings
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