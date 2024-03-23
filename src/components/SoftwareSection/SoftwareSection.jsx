import React, { useRef, useState, useEffect } from 'react';
import "./SoftwareSection.css";
import SoftwareCard from "../SoftwareCard/SoftwareCard.jsx";
import {useScroll} from "framer-motion";

const SoftwareSection = ({ data }) => {
    const { name, softwares } = data;
    const containerRef = useRef();
    const [scrollPosition, setScrollPosition] = useState(0);
    const [showScrollRightButton, setShowScrollRightButton] = useState(false);
    const [showScrollLeftButton, setShowScrollLeftButton] = useState(false);
    const softwareCardWidth = 370; // Largeur d'une SoftwareCard

    useEffect(() => {
        if (containerRef.current) {
            console.log((containerRef.current.scrollWidth-containerRef.current.clientWidth))
            if (scrollPosition != (containerRef.current.scrollWidth-containerRef.current.clientWidth)){
                setShowScrollRightButton(scroll => true);

            }
            console.log(scrollPosition, containerRef.current.clientWidth)
            if (scrollPosition == containerRef.current.clientWidth) {
                setShowScrollRightButton(scroll => false);
            }
            if (scrollPosition !== 0) {
                setShowScrollLeftButton(scroll => true);
            } else {
                setShowScrollLeftButton(scroll => false);
            }
        }
    }, [scrollPosition, containerRef.current, softwareCardWidth]);

    useEffect(() => {
        if (containerRef.current) {
            const remainingScroll = containerRef.current.scrollWidth - containerRef.current.clientWidth - scrollPosition;
            if (remainingScroll <= 4 * softwareCardWidth) {
                console.log("Il reste 4 SoftwareCards à scroller");
            }
        }
    }, [scrollPosition]);

    const scrollRight = () => {

        containerRef.current.scrollTo({
            left: scrollPosition + softwareCardWidth,
            behavior: 'smooth'
        });
        if (scrollPosition + softwareCardWidth < containerRef.current.clientWidth) {
            setScrollPosition(prevScroll => prevScroll + softwareCardWidth);
        } else {
            setScrollPosition(prevScroll => containerRef.current.clientWidth);
        }
    };
    const scrollLeft = () => {

        containerRef.current.scrollTo({
            left: scrollPosition - softwareCardWidth,
            behavior: 'smooth'
        });
        if (scrollPosition - softwareCardWidth > 0) {
            setScrollPosition(prevScroll => prevScroll - softwareCardWidth);
        } else {
            setScrollPosition(prevScroll => 0);
        }
    };

    return (
        <div className={"SoftwareSection"}>
            <h2 className={"SoftwareSectionTitle"}>{name}</h2>
            <div className={"container"} ref={containerRef}>
                <div className={"SoftwareCards"}>
                    {softwares && softwares.map((software, index) => (
                        <SoftwareCard key={software.id} software={software}/>
                    ))}
                </div>
            </div>
            {showScrollRightButton &&
                <button onClick={scrollRight}> > </button>
            }
            {showScrollLeftButton &&
                <button onClick={scrollLeft}> gauche</button>
            }
        </div>
    );
};

export default SoftwareSection;
