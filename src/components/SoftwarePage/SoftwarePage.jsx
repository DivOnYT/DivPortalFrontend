import React, {useState} from 'react';
import { BsChevronLeft } from "react-icons/bs";
import "./SoftwarePage.css"
import {Image} from "react-bootstrap";

import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import Star from "../../../assets/star.png"
import Pokemon from "../../../assets/pokemonLogo.png"
import PokemonAsset from "../../../assets/pokemon.png"
import CSGO from "../../../assets/csgo.png"

const SoftwarePage = ({ data, onCardClick }) => {
    const [isHoveredGoBack, setIsHoveredGoBack] = useState(false);
    const stars = Array.from({length: 3}, (_, index) => (
        <Image key={index} src={Star} alt="Star" width={30} height={30}/>

    ));

    const images = [
        PokemonAsset,
        Pokemon,
        CSGO
    ]

    const settings = {
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        dots: false,
        autoplay: true,
        speed: 2500,
    };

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
                    <h1 className={"SoftwarePageTitle"}>Pokémon</h1>
                </div>
                <Image src={Pokemon} width={120} height={100} alt={"Alt"} style={{marginRight: 20}}/>
            </div>
            <div className={"content"}>
                <div className={"imageDescription"}>

                    <div className={"image"}>
                        <Slider {...settings} style={{
                            borderRadius: "var(--border-radius)",
                            width: "80%",
                            margin: "auto",
                        }}>
                            {images.map((image, index) => (
                                <Image
                                    key={index}
                                    src={image}
                                    alt={`Slide ${index + 1}`}
                                    height={"700px"}
                                />)
                            )}
                        </Slider>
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